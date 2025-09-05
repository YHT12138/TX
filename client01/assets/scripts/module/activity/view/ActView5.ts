/*
 * @Descripttion: 主线关卡战令活动
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-08-29 11:52:03
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HangUpModule } from "../../hangup/HangUpModule";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActEntranceView } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActView5Component } from "../component/ActView5Component";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView5Reward } from "./ActView5Reward";


@RefClass
export class ActView5 extends ActivityBaseView {
    private _lb_time: cc.Label;
    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _btn_buy: CommonButtonComponent;
    private _btn_help: CommonButtonComponent;
    private _lb_oldPrice: cc.Label;
    private _lb_layerId: cc.Label;
    private _sp_effect: GameSpine;

    private hasOneToGet = false

    public code = EActivityType_Activity_Enum.HangUpSystemWarOrder
    private _targetIndex = -1
    private _orderCode = 0
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView5`
        this.isOpaque = true
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_oldPrice = this.ResBase.getComponent("lb_oldPrice", cc.Label);
        this._lb_layerId = this.ResBase.getComponent("lb_layerId", cc.Label);
        this._sp_effect = this.ResBase.getComponent("sp_effect", GameSpine);

        this._list_rewards.setItemComponent(ActView5Component)
        this._list_rewards.delayFrame = 3
    }

    public initRunData(args?: any): void {
        this._orderCode = 0
    }

    public updateView(params?: any): void {
        this._updateList()
    }

    private _updateList() {
        let data = ActivityModule.Ins.getData(this.code)
        if (Object.keys(data).length == 0) {

            setTimeout(() => {
                UIMgr.Ins.close(ActEntranceView)
            }, 0);
            return
        }
        let info = ActivityModule.Ins.getInfo(this.code)
        let isPurchase = data.isPurchase
        let targeted: {
            hangUpCode: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        this.hasOneToGet = false
        let dataList = []
        let allConfig = info.config
        let orderCode = data.orderCode || 1
        let config = allConfig[orderCode - 1]
        let curId = HangUpModule.Ins.challengeInfo.sectionId

        if (this._orderCode && this._orderCode != orderCode) {
            //更新到下一个了
            setTimeout(() => {
                UIMgr.Ins.close(ActEntranceView)
            }, 0);
            return
        }

        this._orderCode = orderCode

        this._lb_oldPrice.string = i18n`原价：${LanguageUtils.getInstance().getPriceTextByLan(config[5])}`
        this._lb_layerId.string = curId + ""

        let goodId = data.rechargeLevel
        let canBuyTime = config[2]
        let unlockHangUpId = config[3]
        let rewardConfigs = data.rewardsConfs
        rewardConfigs.forEach((a: any) => {
            let needHangUpId = a[0]
            let freeRewards = a[1]
            let payRewards = a[2]
            let data: ActivityDataItem = {
                activityCode: this.code,
                id: needHangUpId,
                title: "",
                status: REWARD_STATUS.UNAVAILABLE,
                rewards: payRewards,
                ext: {
                    status: REWARD_STATUS.UNAVAILABLE,
                    rewards: freeRewards,
                    orderCode: orderCode,
                    isPurchase: isPurchase,
                },
                btnFunc: this._onRewardBtnTap
            }
            if (curId >= needHangUpId) {
                data.status = REWARD_STATUS.AVAILABLE
                data.ext.status = REWARD_STATUS.AVAILABLE
            }

            let record = targeted.find(e => {
                return e.hangUpCode == needHangUpId
            })
            if (record && record.isFreeTarget) {
                data.ext.status = REWARD_STATUS.RECEIVED
            }
            if (record && record.isBuyTarget) {
                data.status = REWARD_STATUS.RECEIVED
            }
            if (!isPurchase) {
                data.status = REWARD_STATUS.GO_RECHARGE
            }
            if (data.status == REWARD_STATUS.AVAILABLE || data.ext.status == REWARD_STATUS.AVAILABLE) {
                this.hasOneToGet = true
            }
            dataList.push(data)
        })


        dataList.sort((a, b) => {
            // if (a.status != b.status)
            //     return a.status - b.status
            return a.id - b.id
        })
        this._list_rewards.dataProvider = dataList


        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (!isPurchase) {
                this._btn_buy.color = BTN_COLOR.BLUE
                this._btn_buy.string = i18n`${goodInfo.price}元解锁`
            } else {
                this._btn_buy.color = BTN_COLOR.GRAY
                this._btn_buy.string = i18n`已兑换`
            }
        } else {
            this._btn_buy.string = i18n`商品信息错误`
        }

        let targetIndex = -1
        for (let i = 0; i < dataList.length; i++) {
            let d = dataList[i]
            if (d.status == REWARD_STATUS.AVAILABLE || d.ext.status == REWARD_STATUS.AVAILABLE) {
                targetIndex = i
                break
            }
        }
        if (targetIndex < 0) {
            //没有可以领的
            for (let i = 0; i < dataList.length; i++) {
                let d = dataList[i]
                if (d.status != REWARD_STATUS.RECEIVED || d.ext.status != REWARD_STATUS.RECEIVED) {
                    targetIndex = i
                    break
                }
            }
        }
        if (targetIndex >= 0) {
            // setTimeout(() => {
            //     this._list_rewards.scrollToIndex(targetIndex, 0.2)
            // }, 0.2);
            this._targetIndex = targetIndex
        }

        if (isPurchase) {
            this.stopTimer()
            this._btn_buy.node.parent.active = false
            this._lb_time.node.parent.active = false
            this._sp_effect.source = ResPathUtils.getNewUIEffectPath("ui_tongguanzhanling")
            this._sp_effect.play("ui_tongguanzhanling", true)
        } else {
            this.decorateTimer(this._lb_time)
            this._lb_time.node.parent.active = true
            this._btn_buy.node.parent.active = true
            this._sp_effect.source = ``
        }

    }


    private _onBtnActivateTap() {
        let data = ActivityModule.Ins.getData(this.code)
        let isPurchase = data.isPurchase
        if (isPurchase) {
            PopMgr.Ins.show(i18n("已兑换"))
        } else {
            UIMgr.Ins.open(ActView5Reward, UILayerType.View)
        }
    }

    _onRewardBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.GO_RECHARGE:
                switch (data.ext.status) {
                    case REWARD_STATUS.UNAVAILABLE:
                        PopMgr.Ins.show(i18n`冒险关卡不足`);
                        break
                    case REWARD_STATUS.AVAILABLE:
                        ActivityModule.Ins.getCommonReward({
                            code: data.activityCode,
                            jsonArgs: JSON.stringify({ orderCode: data.ext.orderCode, hangUpCode: 0 })
                        });
                        break
                    case REWARD_STATUS.RECEIVED:
                        UIMgr.Ins.open(ActView5Reward, UILayerType.View)
                        break
                }
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`冒险关卡不足`);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ orderCode: data.ext.orderCode, hangUpCode: 0 })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`);
                break
        }
    }

    addEvents(): void {
        super.addEvents()

        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._list_rewards.setItemOpenAniCompleteCallback(this.onItemOpenAniCompleteCallback.bind(this))
    }

    removeEvents(): void {
        super.removeEvents()

        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._list_rewards.setItemOpenAniCompleteCallback(undefined)
    }


    private _onBtnHelpTap() {
        let btnNode = this._btn_help.node;
        let param: CommonRulerHelperViewVo = {
            content: this.info.config[0][6],
            worldPos: btnNode.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, param);
    }

    onItemOpenAniCompleteCallback(index: number, hasPlayAnimation: boolean) {
        if (hasPlayAnimation) {
            if (this._targetIndex >= 0) {
                this._list_rewards.scrollToIndex(this._targetIndex, 0.4)
                this._targetIndex = -1
            }
        }
    }
}