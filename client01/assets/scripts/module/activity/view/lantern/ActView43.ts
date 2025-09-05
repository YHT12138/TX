import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../../../proxy/proto/PropertyProto";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Actview88UseView } from "../Actview88UseView";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { CommonTipsDialog } from "../../../common/view/CommonTipsDialog";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { GameLabel } from "../../../../extension/game/GameLabel";



@RefClass
export class ActView43 extends ActivityBasePanel {

    protected _list: ScrollerListComponent<ActivityDataItem>;
    private _resourceBar: ResourceBarComponent;
    private _cost: IEntityDataLoader = undefined
    private _img_back: GameButton;
    private _otherBg: GameSprite;
    // private _bg: GameSprite;
    // private _heroModel: GameSprite;
    // private _lb_title: GameLabel;


    private _codeBg = {
        [1043]: 'activity/ui/dragonBoatFestival/bg/dw_img_jierishizhedi',
        [2043]: 'activity/ui/midAutumBg/zqhd_img_sddi1',
        [43]: 'activity/ui/midAutumBg/zqhd_img_sddi1'
    }


    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/lantern/ActView43'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._otherBg = this.ResBase.getComponent("otherBg", GameSprite);
        // this._bg = this.ResBase.getComponent("bg", GameSprite);
        // this._heroModel = this.ResBase.getComponent("heroModel", GameSprite);
        // this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);

    }

    public addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this)
    }

    removeEvents() {
        super.removeEvents()
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._cost = undefined
    }

    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return

        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);

        let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
        let data: ICommonRewardData = {
            entityList: rewardList.rewardList,

        }
        UIMgr.Ins.open(CommonRewardView, UILayerType.Tooltip, data)


    }

    public updateView(params?: any): void {
        super.updateView(params);
        let source = this._codeBg[this.code] ?? this._codeBg[1043];
        this._otherBg.source = source;
        this.updateInfo()
    }


    updateInfo() {
        this._cost = undefined
        let a = this.getDataList()
        this._list.replaceAll(a)
        this.updateMoney()
    }

    public updateMoney() {

        let lst = [
            [this._cost.type, this._cost.code, true],
        ];

        this._resourceBar.setData({
            data: lst,
            gap: 35
        });
    }


    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return

        let targeted = data.targeted;
        let content = info.config


        let config = content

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
            if (!this._cost) {
                this._cost = itemCostLoader
            }
            let itemCostName = itemCostLoader.name
            let title = costs[0][2] == 0 ? i18n('免费礼包') : item[4]
            let btnLabel = ''
            let costIcon = ''
            let costNum = null
            // if (status == REWARD_STATUS.CANBUY && itemCostLoader.type != EPropertyType_Property_Enum.EPropertyTypeDiamond) {
            //     btnLabel = '兑换'

            // }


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



            //愚人节活动用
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

        //显示道具
        let lastConfig = config[config.length - 1];
        let costs = lastConfig[2]
        let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
        //只要道具不是上面2个就显示


        return dataList
    }
    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.CANBUY:
                let costs = data.ext
                if (EntityDataLoader.Ins.checkEnough(costs, true)) {
                    let info = ActivityModule.Ins.getInfo(data.activityCode)
                    let typeCode = info.typeCode
                    if (data.activityCode == 88 && data.max >= 100) {
                        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
                    }
                    else if (typeCode && (typeCode == EActivityType_Activity_Enum.ExchangeShop || typeCode == EActivityType_Activity_Enum.FestivalEnvoy) || typeCode == EActivityType_Activity_Enum.LanternFestivalEnvoy) {
                        UIMgr.Ins.open(Actview88UseView, UILayerType.Tooltip, data)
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

}