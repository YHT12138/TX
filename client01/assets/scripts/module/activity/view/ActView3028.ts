import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent"
import { REWARD_STATUS } from "../../../core/constant/ClientEnum"
import { UIMgr } from "../../../core/manager/UIMgr"
import { PopMgr } from "../../../core/popMessage/PopMgr"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { GameLabel } from "../../../extension/game/GameLabel"
import { GameSprite } from "../../../extension/game/GameSprite"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto"
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto"
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto"
import { EntityDataLoader } from "../../common/entites/EntityDataLoader"
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog"
import { ActivityModule } from "../ActivityModule"
import { ActivityBaseView } from "../base/ActivityBaseView"
import { ActivityDataItem } from "../base/ActivityDataItem"
import { ActivityModuleEventType } from "../types/ActivityModuleEventType"
import { Actview88UseView } from "./Actview88UseView"
import { ActView2122ItemCom } from "./halloween/ActView2122ItemCom"



@RefClass
export class ActView3028 extends ActivityBaseView {
    private _img_viewBg: GameSprite;
    private _lb_time: GameLabel;
    private _list: ScrollerListComponent<ActivityDataItem>;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView3028`
    }

    init(root: cc.Node) {
        super.init(root)
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(ActView2122ItemCom)
    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    public updateView(params?: any) {
        super.updateView(params)
        this.decorateTitleImg(this._img_viewBg);
        this.decorateTimer(this._lb_time);
        let arr: ActivityDataItem[] = this.getDataList();
        this._list.replaceAll(arr);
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
                //愚人节活动用
                rewards: item[5] || rewards,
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
    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.CANBUY:
                let costs = data.ext
                let info = ActivityModule.Ins.getInfo(data.activityCode)
                let typeCode = info.typeCode
                let needMutilBuyCode = [EActivityType_Activity_Enum.FestivalExchangeShop]
                if (EntityDataLoader.Ins.checkEnough(costs, true)) {
                    if (data.activityCode == 88 && data.max >= 100) {
                        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
                    }
                    else if (data.activityCode == 2122 || needMutilBuyCode.indexOf(typeCode) >= 0) {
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

}