import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { CanyonLO } from "../../../../config/CanyonLO";
import { REWARD_STATUS, BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CanyonModule } from "../../../canyon/CanyonModule";

import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActView26Component } from "../../component/ActView26Component";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView426RewView } from "./ActView426RewView";



@RefClass
export class ActView426 extends ActivityBasePanel {
    // private _lb_time: cc.Label;
    // private _btn_help: CommonButtonComponent;
    // private _sp_effect: GameSpine;
    private _titLb: cc.Label;

    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _btn_buy: CommonButtonComponent;
    private _lb_layerId: cc.Label;
    private _big_reward: ActView26Component;
    private _node_fan: cc.Node;
    private _btn_close: CommonButtonComponent;
    private _lb_mult: GameLabel;

    private _dataList = [];
    private _preIndex = undefined; // 特殊奖励的上一次展示

    private _targetIndex = -1
    private _orderCode = 0

    public code = EActivityType_Activity_Enum.CanyonWarOrder

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView26`
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        // this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        // this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        // this._sp_effect = this.ResBase.getComponent("sp_effect", GameSpine);

        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._lb_layerId = this.ResBase.getComponent("lb_layerId", cc.Label);
        this._big_reward = this.ResBase.getComponent("big_reward", ActView26Component);
        this._node_fan = this.ResBase.getNode("node_fan");
        this._lb_mult = this.ResBase.getComponent("mult_lb", GameLabel);

        this._list_rewards.setItemComponent(ActView26Component)
        this._list_rewards.delayFrame = 3;
        this._titLb = this.ResBase.getComponent("titLb", cc.Label);

    }

    public initRunData(args?: any): void {
        this._orderCode = 0
    }

    public updateView(params?: any): void {
        super.updateView(params);
        this._updateList();
        this._titLb.string = '峡谷契约'
    }

    commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        super.commonOperationHandle(source, args);

        if (!ActivityModule.Ins.isOpen(this.code)) {
            this.close();
        }
    }

    private _updateList() {
        let data = ActivityModule.Ins.getData(this.code)
        if (Object.keys(data).length == 0) {
            return
        }
        let info = ActivityModule.Ins.getInfo(this.code)
        let isPurchase = data.isPurchase
        let targeted: {
            code: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        this._dataList = []
        let allConfig = info.config
        let orderCode = data.orderCode || 1
        let config = allConfig.find((e) => {
            return e[0] == orderCode;
        });





        let curId = CanyonModule.Ins?.stageInfo?.hStageId ?? 0;


        if (this._orderCode && this._orderCode != orderCode) {
            //更新到下一个了
            setTimeout(() => {
                this.close();
            }, 0);
            return
        }

        this._orderCode = orderCode

        this._lb_layerId.string = curId + ""
        this._lb_mult.string = config[5] + i18n("倍返利");

        let goodId = data.rechargeLevel
        let rewardConfigs = config[4];

        // 遍历关卡奖励 [[关卡code，免费奖励, 付费奖励]]
        rewardConfigs.forEach((a: any) => {
            let needHangUpId = a[0] // 对应的解锁层数
            // let freeRewards = a[1]  
            let payRewards = a[2]   // 付费奖励

            let data: ActivityDataItem = {
                activityCode: this.code,                // 活动 code
                id: needHangUpId,                       // 对应的解锁的层数
                title: "",
                status: REWARD_STATUS.UNAVAILABLE,      // 当前的状态不可领取
                rewards: payRewards,                    // 付费奖励（只有付费奖励）
                ext: {
                    // status: REWARD_STATUS.UNAVAILABLE,
                    // rewards: freeRewards, 
                    // 没有免费的奖励了，也没有相应的状态了

                    isEnd: false,
                    isBigReward: a[3],
                    orderCode: orderCode,           // 战令 code （某段区间）
                    isPurchase: isPurchase,         // 是否购买了当前战令（code）
                },
                btnFunc: this._onRewardBtnTap
            }

            if (curId >= needHangUpId) {
                data.status = REWARD_STATUS.AVAILABLE
            }

            // 找找有没有领取过
            let record = targeted.find(e => {
                return e.code == needHangUpId
            })
            if (record && record.isBuyTarget) {
                data.status = REWARD_STATUS.RECEIVED
            }
            // if (!isPurchase) {
            //     data.status = REWARD_STATUS.GO_RECHARGE
            // }
            this._dataList.push(data)
        })


        this._dataList.sort((a, b) => {
            // if (a.status != b.status)
            //     return a.status - b.status
            return a.id - b.id
        })
        this._list_rewards.dataProvider = this._dataList

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (!isPurchase) {
                this._btn_buy.color = BTN_COLOR.BLUE
                this._btn_buy.string = i18n`${goodInfo.price}元解锁`
            } else {
                this._btn_buy.color = BTN_COLOR.GRAY
                this._btn_buy.string = i18n`已解锁`
            }
        } else {
            this._btn_buy.string = i18n`商品信息错误`
        }

        let targetIndex = -1
        for (let i = 0; i < this._dataList.length; i++) {
            let d = this._dataList[i]
            if (d.status == REWARD_STATUS.AVAILABLE) {
                targetIndex = i
                break
            }
        }
        if (targetIndex < 0) {
            //没有可以领的
            for (let i = 0; i < this._dataList.length; i++) {
                let d = this._dataList[i]
                if (d.status != REWARD_STATUS.RECEIVED) {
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
            // this.stopTimer()
            this._node_fan.active = false;
            // this._btn_buy.node.parent.active = false
            // this._lb_time.node.parent.active = false
            // this._sp_effect.source = ResPathUtils.getNewUIEffectPath("ui_tongguanzhanling")
            // this._sp_effect.play("ui_tongguanzhanling", true)
        } else {
            this._node_fan.active = true;
            // this.decorateTimer(this._lb_time)
            // this._lb_time.node.parent.active = true
            // this._btn_buy.node.parent.active = true
            // this._sp_effect.source = ``
        }

        TimeMgr.Ins.callLater(0.1, () => {
            this.onScrolling(true);
        });
    }

    private onScrolling(force) {
        let begin = this._list_rewards.beginShowIndex;
        let end = this._list_rewards.endShowIndex;

        if (begin == -1 && end == -1) {
            return;
        }

        let index: number = undefined;
        let show = undefined;
        for (let i = this._dataList.length - 1; i >= 0; i--) {
            if (this._dataList[i].ext.isBigReward == 1) {
                show = this._dataList[i];
                index = i;
                break;
            }
        }

        for (let i = end - 1; i < this._dataList.length; i++) {
            if (this._dataList[i].ext.isBigReward == 1) {
                show = this._dataList[i];
                index = i;
                break;
            }
        }

        let tmpData: ActivityDataItem = {
            activityCode: show.activityCode,
            id: show.id,
            title: "",
            status: show.status,
            rewards: show.rewards,
            ext: {
                isEnd: true,
                isBigReward: show.ext.isBigReward,
                orderCode: show.ext.orderCode,
                isPurchase: show.ext.isPurchase,
            },
            btnFunc: this._onRewardBtnTap
        }

        if (force && force == true) {
            this._preIndex = undefined;
            this._big_reward.data = tmpData;
            return;
        }

        if (this._preIndex) {
            if (this._preIndex != index) {
                this._big_reward.data = tmpData;
                this._preIndex = index;
            }
            return;
        }

        this._big_reward.data = tmpData;
        this._preIndex = index;
    }


    private _onBtnActivateTap() {
        let data = ActivityModule.Ins.getData(this.code)
        let isPurchase = data.isPurchase
        if (isPurchase) {
            PopMgr.Ins.show(i18n("已兑换"))
        } else {
            UIMgr.Ins.open(ActView426RewView, UILayerType.View)
        }
    }

    _onRewardBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.GO_RECHARGE:
                UIMgr.Ins.open(ActView426RewView, UILayerType.View)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`冒险关卡不足`);
                break
            case REWARD_STATUS.AVAILABLE:
                if (!data.ext.isPurchase) {
                    UIMgr.Ins.open(ActView426RewView, UILayerType.View)
                }
                else {
                    ActivityModule.Ins.getCommonReward({
                        code: data.activityCode,
                        jsonArgs: JSON.stringify({ orderCode: data.ext.orderCode, code: 0 })
                    });
                }
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`);
                break
        }
    }

    private _onBtnCloseTap() {
        this.close();
    }

    addEvents(): void {
        super.addEvents()

        // this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._list_rewards.setItemOpenAniCompleteCallback(this.onItemOpenAniCompleteCallback.bind(this))

        this._list_rewards.scrollerView.node.on('scrolling', this.onScrolling, this);
    }

    removeEvents(): void {
        super.removeEvents()

        // this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._list_rewards.setItemOpenAniCompleteCallback(undefined)

        this._list_rewards.scrollerView.node.off('scrolling', this.onScrolling, this);
    }


    // private _onBtnHelpTap() {
    //     let btnNode = this._btn_help.node;
    //     let param: CommonRulerHelperViewVo = {
    //         content: this.info.config[0][6],
    //         worldPos: btnNode.convertToWorldSpaceAR(cc.v2(0, 0)),
    //     }
    //     UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, param);
    // }

    onItemOpenAniCompleteCallback(index: number, hasPlayAnimation: boolean) {
        if (hasPlayAnimation) {
            if (this._targetIndex >= 0) {
                this._list_rewards.scrollToIndex(this._targetIndex, 0.4)
                this._targetIndex = -1
            }
        }
    }
}