import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent, ITabBarItemData } from "../../../component/ui/tabbar/TabBarComponent";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { Actview88UseView } from "./Actview88UseView";

/**
 *
 * 拥有页签的商店
 *
 */

@RefClass
export class ActView38 extends ActivityBaseView {
    private _img_viewBg: GameSprite;
    private _lb_time: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _lb_cost_num: GameLabel;
    private _sp_cost_icon: GameSprite;
    private _tabBar_actview: TabBarComponent;


    private _costLoader: IEntityDataLoader = undefined
    /**tabbar的index */
    private _curTabBarIndex = undefined

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", GameLabel);
        this._sp_cost_icon = this.ResBase.getComponent("sp_cost_icon", GameSprite);
        this._tabBar_actview = this.ResBase.getComponent("tabBar_actview", TabBarComponent);
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
    }

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView38`
    }

    public addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updatePage, this)
        this._sp_cost_icon.node.on(cc.Node.EventType.TOUCH_END, this.showPropDeatil, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updatePage, this)
        this._sp_cost_icon.node.off(cc.Node.EventType.TOUCH_END, this.showPropDeatil, this)
        this._curTabBarIndex = 0


        let info = this.info
        if (info) {
            let config = info.config
            for (let i = 0; i < config.length; i++) {
                let one = config[0][0]
                let costCode = one[0][2][0][1]
                BagModule.Ins.removeItemListen(costCode, this.updateRed, this)
            }
        }


    }

    updatePage(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateList();
            this.updateRed()
        }
    }




    updateRed() {
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
        if (!info || !data) {
            return false
        }
        let targeted = data.targeted;
        let config = info.config
        config.forEach((value, index) => {
            let shopInfo = value[0]
            let find = false
            let addNode = this._tabBar_actview.node.children[index]


            for (let j = 0; j < shopInfo.length; j++) {
                let item = shopInfo[j]
                if (item[4] == undefined || item[4] != 0) {

                    let buyItem = item[1];
                    let itemType = buyItem[0][0]
                    let itemCode = buyItem[0][1]
                    if (itemType == EEntityType_Common_Enum.EEntityTypeItem) {
                        let buyLoader = EntityDataLoader.Ins.getDataLoader({ type: itemType, code: itemCode })
                        //@ts-ignore
                        if (BagModule.Ins.checkSkinHasGet(buyLoader)) {
                            continue 
                        }
                    }


                    let id = item[0]
                    let costs = item[2]
                    let buyTimes = item[3]
                    let hasBuy = 0
                    for (let index in targeted) {
                        let item = targeted[index]
                        if (item.code == id) {
                            hasBuy = item.times
                            break;
                        }
                    }
                    if (hasBuy < buyTimes) {
                        let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
                        if (itemCostLoader.hasNum >= costs[0][2]) {
                            find = true;
                            break
                        }
                    }
                }

            }
            if (find) {
                NoticeMgr.Ins.addNoticeImg(addNode, cc.v3(58, 25), 0.8)
            }
            else {
                NoticeMgr.Ins.removeNoticeImg(addNode)
            }
        })
    }

    public updateView(params?: any): void {
        super.updateView(params);
        this.initTabBar()
        this.decorateTimer(this._lb_time)
        this.decorateTitleImg(this._img_viewBg);
        this.updateList()
        this.updateRed()

        let info = this.info
        if (info) {
            let config = info.config
            for (let i = 0; i < config.length; i++) {
                let one = config[0][0]
                let costCode = one[0][2][0][1]
                BagModule.Ins.addItemListen(costCode, this.updateRed, this)
            }
        }

    }

    protected decorateTitleImg(imgNode: GameSprite) {
        let config = ActivityConfig.Ins.getActivityImg(this.code)
        let source = config && JSON.parse(config.img_title)[this._curTabBarIndex] || ""
        imgNode.source = "ext_ui/activity/title/" + source
    }

    private updateList() {
        this._costLoader = undefined
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.replaceAll(arr)
    }


    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return

        let targeted = data.targeted;
        let content = info.config
        let config = content[this._curTabBarIndex][0]
        let dataList = []

        for (let i = 0; i < config.length; i++) {
            let item = config[i];
            let id = item[0]
            let rewards = item[1]
            let costs = item[2]
            let buyTimes = item[3]
            let discount = item[4]
            let status = costs[0][2] == 0 ? REWARD_STATUS.AVAILABLE : REWARD_STATUS.CANBUY
            let hasBuy = 0
            for (let index in targeted) {
                let item = targeted[index]
                if (item.code == id) {
                    hasBuy = item.times
                    break;
                }
            }
            if (hasBuy >= buyTimes) {
                status = REWARD_STATUS.HASBUY
            }
            let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
            if (!this._costLoader) {
                this._costLoader = itemCostLoader
                this.updateCost()
            }
            let title = costs[0][2] == 0 ? i18n('免费礼包') : item[4]
            let btnLabel = ''
            let costIcon = ''
            let costNum = null
            if (status == REWARD_STATUS.CANBUY) {
                costIcon = itemCostLoader.icon
                costNum = costs[0][2]
                btnLabel = ''
            }
            else if (status == REWARD_STATUS.AVAILABLE) {
                btnLabel = i18n('领取')
            }
            else if (status == REWARD_STATUS.HASBUY) {
                btnLabel = i18n('已领取')
            }

            if (item[6]) buyTimes = item[6]
            let data: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: title,
                key: hasBuy,
                max: buyTimes,
                rewards: rewards,
                status: status,
                //discount: discount,
                ext: costs,
                btnFunc: this.onBtnTap,
                btnLabel: btnLabel,
                costIcon: costIcon,
                costNum: costNum
            }
            dataList.push(data)
        }


        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })

        return dataList
    }

    updateCost() {
        this._sp_cost_icon.source = this._costLoader.icon;
        this._lb_cost_num.string = `${this._costLoader.hasNum}`
        this._lb_cost_num.fontSize = 34
    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.CANBUY:
                let costs = data.ext
                if (EntityDataLoader.Ins.checkEnough(costs, true)) {
                    let info = ActivityModule.Ins.getInfo(data.activityCode)
                    let typeCode = info.typeCode
                    let needMutilBuyCode = [EActivityType_Activity_Enum.ExchangeShop, EActivityType_Activity_Enum.FestivalEnvoy
                        , EActivityType_Activity_Enum.DiamondGifts2, EActivityType_Activity_Enum.FestivalExchangeShop
                    ]
                    if (data.activityCode == 88 && data.max >= 100) {
                        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
                    }
                    else if (needMutilBuyCode.indexOf(typeCode) >= 0) {
                        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
                    }
                    else {
                        let cost = costs[0];
                        // 如果消耗点券即弹窗确认
                        if (cost[0] == EEntityType_Common_Enum.EEntityTypeMoney &&
                            cost[1] == EPropertyType_Property_Enum.EPropertyTypeDiamond) {     // 判断消耗物是点券
                            let params = {
                                clickCB: (ret: { type: number }) => {
                                    if (ret.type) {
                                        ActivityModule.Ins.doCommonOperation({
                                            code: data.activityCode,
                                            jsonArgs: JSON.stringify({ id: data.id, num: 1 })
                                        });
                                    }
                                },
                                costTips: i18n`兑换？`,
                                cost: costs
                            }
                            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
                        }
                        else {
                            ActivityModule.Ins.doCommonOperation({
                                code: data.activityCode,
                                jsonArgs: JSON.stringify({ id: data.id, num: 1 })
                            });
                        }
                    }

                }
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已购买`)
                break

            case REWARD_STATUS.AVAILABLE:
                let costss = data.ext
                if (EntityDataLoader.Ins.checkEnough(costss, true))
                    ActivityModule.Ins.doCommonOperation({
                        code: data.activityCode,
                        jsonArgs: JSON.stringify({ id: data.id, num: 1 })
                    });
                break
        }
    }


    private showPropDeatil() {
        if (this._costLoader) {
            this._costLoader.showDetails(EntityActionType.Detial)
        }
    }

    initTabBar() {
        this._curTabBarIndex = 0
        let dataList = []
        let colorAttr = ['#fff5b0', '#ffd8a5']
        let icon = ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniuxz']
        let spineInfo = {
            path: 'resources/spine/newui/ui_xiangouyouhui/ui_xiangouyouhui',
            action: 'ui_xiangouyouhui',
            isLoop: true
        }
        let info = this.info;
        let config = info.config;
        config.forEach((value, index) => {
            let text = value[value.length - 1]

            let data: ITabBarItemData = {
                icon: icon[index],
                iconSelect: icon[index],
                text: text,
                index: index,
                isSelected: index == this._curTabBarIndex,
                fontFixedColor: colorAttr[index],
                spineInfo: spineInfo
            }
            dataList.push(data)
        })
        this._tabBar_actview.currentIndex = this._curTabBarIndex
        this._tabBar_actview.setData(dataList)
        this._tabBar_actview.onItemSelectCallback = this.tabBarTapFunc.bind(this)
    }


    /**tabbar的回调 */
    tabBarTapFunc(index: number) {
        if (index == this._curTabBarIndex) {
            return
        }
        this._curTabBarIndex = index
        this.updateList()
        this.decorateTitleImg(this._img_viewBg);
    }

}