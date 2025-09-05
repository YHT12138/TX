
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { Json } from "../../../extension/basecore/Json";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { TaskView } from "../../task/TaskView";
import { ActEntranceView } from "../ActEntranceView";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActView123Comp } from "../component/ActView123Comp";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView123BuyLevelView } from "./ActView123BuyLevelView";
import { ActView123RewardView } from "./ActView123RewardView";



@RefClass
export class ActView123 extends ActivityBaseView {
    private _lb_time: cc.Label;
    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _btn_buy: CommonButtonComponent;
    private _btn_help: CommonButtonComponent;
    private timer_123

    private _lb_use: cc.Label;

    private _mult_lb: cc.Label;


    private _jumpBtn: GameButton;
    private allProgressNum: cc.Label;
    private bonus_points_pro_bar: cc.ProgressBar;

    private _img_title: GameSprite;
    private _img_pb_icon: GameSprite;
    private _lb_tip: GameLabel;

    private hasOneToGet = false

    private _targetIndex = -1
    private _orderCode = 0
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView123`
        this.isOpaque = true
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);


        this._jumpBtn = this.ResBase.getComponent("jumpBtn", GameButton);
        this.allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);
        this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", cc.ProgressBar);
        this._lb_use = this.ResBase.getComponent("lb_use", cc.Label);
        this._mult_lb = this.ResBase.getComponent("mult_lb", cc.Label);

        this._img_title = this.ResBase.getComponent("img_title", GameSprite);
        this._img_pb_icon = this.ResBase.getComponent("img_pb_icon", GameSprite);
        this._lb_tip = this.ResBase.getComponent("lb_tip", GameLabel);

        this._list_rewards.setItemComponent(ActView123Comp)
        this._list_rewards.delayFrame = 3
    }

    public initRunData(args?: any): void {
        this._orderCode = 0
        this._jumpBtn.node.active = false
    }

    public updateView(params?: any): void {
        super.updateView(params)
        super.decorateTitleImg(this._img_title)
        this._updateList()


        {
            let config = ActivityElementLO.get(this.code)
            if (config) {
                let c = Json.parse(config.element)
                this._img_pb_icon.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, c[0][0])
            } else {
                this._img_pb_icon.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, "llzl_icon_zlhz")

            }
        }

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
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        this.hasOneToGet = false
        let dataList = []
        let allConfig = info.config
        let orderCode = data.orderCode || 1
        let config = allConfig[orderCode - 1]
        let curId = data.level

        {
            let imgConfig = ActivityConfig.Ins.getActivityImg(this.code)
            if (imgConfig) {
                let title = i18n(JSON.parse(imgConfig.des_title)[0]) || i18n("战令")
                if (config[12]) {
                    //为了不影响线上 1是隐藏 0/undefined是显示
                    this._lb_tip.string = ``
                } else {
                    this._lb_tip.string = i18n`Ps:完成日常任务可获得提升${title}的经验`
                }
            }
        }

        this._jumpBtn.node.active = !config[11]

        this._lb_use.string = curId
        let levelConfs = config[5]  //data.levelConfs
        levelConfs.sort((a, b) => {
            return a[0] - b[0]
        })

        this._mult_lb.string = config[7] + i18n('倍返利')

        let expLeft = data.exp
        if (curId >= levelConfs[levelConfs.length - 1][0]) {
            this.bonus_points_pro_bar.progress = 1
            this.allProgressNum.string = i18n('已满级')
        }
        else {
            let expRight = levelConfs[curId + 1][1]
            this.bonus_points_pro_bar.progress = expLeft / expRight
            this.allProgressNum.string = expLeft + '/' + expRight
        }


        if ((this._orderCode && this._orderCode != orderCode) || !ActivityModule.Ins.isOpen(this.code)) {
            //更新到下一个了
            setTimeout(() => {
                UIMgr.Ins.close(ActEntranceView)
            }, 0);
            return
        }

        this._orderCode = orderCode



        let goodId = data.rechargeLevel
        // let canBuyTime = config[2]
        // let unlockHangUpId = config[3]
        let rewardConfigs = config[4] //data.rewardsConfs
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
                return e.level == needHangUpId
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
        this._list_rewards.replaceAll(dataList)


        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (!isPurchase) {
                this._btn_buy.color = BTN_COLOR.YELLOW
                this._btn_buy.string = i18n`${goodInfo.price}元解锁`
                this._mult_lb.node.parent.active = true
            } else {
                this._btn_buy.color = BTN_COLOR.YELLOW
                this._btn_buy.string = i18n`兑换等级`
                this._mult_lb.node.parent.active = false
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
            this.onItemOpenAniCompleteCallback()
        }

        // if (isPurchase) {
        //     this.stopTimer()

        //     this._lb_time.node.parent.active = false

        // } else {
        this.decorateTimer_123(this._lb_time)
        this._lb_time.node.parent.active = true

        // }

    }




    protected decorateTimer_123(lb_time: cc.Label) {
        if (this.timer_123) {
            clearInterval(this.timer_123)
            this.timer_123 = 0
        }

        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        if (leftTime <= 0) {

            setTimeout(() => {
                UIMgr.Ins.close(ActEntranceView)
            }, 0);
            return

        }
        this.isOpenBuyLevel()
        lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        this.timer_123 = setInterval(() => {
            leftTime--
            if (leftTime <= 0) {
                setTimeout(() => {
                    UIMgr.Ins.close(ActEntranceView)
                }, 0);
                return
            }
            this.isOpenBuyLevel()
            lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        }, 1000)


    }

    isOpenBuyLevel() {
        let data = this.data
        if (data.isPurchase) {
            let info = this.info
            //这个是28
            let needPassDay = info.config[0][8]
            let start = data.triggerDt
            let serverTime = TimerManager.Ins.getServerTime()
            let pass = serverTime - start
            //大于等于27就开
            let day = Math.floor((pass) / (60 * 60 * 24))
            if (day >= needPassDay - 1) {
                if (!this._btn_buy.node.active) {
                    this._btn_buy.node.active = true
                }
            }
            else {
                if (this._btn_buy.node.active) {
                    this._btn_buy.node.active = false
                }
            }
        }
        else {
            if (!this._btn_buy.node.active) {
                this._btn_buy.node.active = true
            }
        }


    }

    protected stopTimer_123() {
        if (this.timer_123) {
            clearInterval(this.timer_123)
            this.timer_123 = 0
        }
    }


    private _onBtnActivateTap() {
        let data = ActivityModule.Ins.getData(this.code)
        let isPurchase = data.isPurchase
        if (isPurchase) {
            let cur = data.level

            let allConfig = this.info.config
            let orderCode = data.orderCode || 1
            let config = allConfig[orderCode - 1]
            let levelConfig = config[5]
            levelConfig.sort((a, b) => {
                return a[0] - b[0]
            })
            let max = levelConfig[levelConfig.length - 1][0]
            if (cur >= max) {
                PopMgr.Ins.show(i18n('已经最大级了'))
                return
            }

            UIMgr.Ins.open(ActView123BuyLevelView, UILayerType.View, { activityCode: this.code })
        } else {
            UIMgr.Ins.open(ActView123RewardView, UILayerType.View, { activityCode: this.code })
        }
    }

    _onRewardBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.GO_RECHARGE:
                switch (data.ext.status) {
                    case REWARD_STATUS.UNAVAILABLE:
                        PopMgr.Ins.show(i18n`等级不足`);
                        break
                    case REWARD_STATUS.AVAILABLE:
                        ActivityModule.Ins.getCommonReward({
                            code: data.activityCode,
                            jsonArgs: JSON.stringify({ orderCode: data.ext.orderCode, level: 0 })
                        });
                        break
                    case REWARD_STATUS.RECEIVED:
                        UIMgr.Ins.open(ActView123RewardView, UILayerType.View, { activityCode: this.code })
                        break
                }
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`等级不足`);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ orderCode: data.ext.orderCode, level: 0 })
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

        // this._list_rewards.setItemOpenAniCompleteCallback(this.onItemOpenAniCompleteCallback.bind(this))

        this._jumpBtn.addListener(BtnEventType.OnTouchTap, this.openTaskView, this)
    }

    removeEvents(): void {
        super.removeEvents()


        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        //  this._list_rewards.setItemOpenAniCompleteCallback(undefined)

        this._jumpBtn.removeListener(BtnEventType.OnTouchTap, this.openTaskView, this)
        this._targetIndex = -1
        this.stopTimer_123()
    }

    openTaskView() {

        this.close()
        UIMgr.Ins.close(ActEntranceView)
        UIMgr.Ins.open(TaskView, UILayerType.View)
    }

    // private _onBtnHelpTap() {
    //     let btnNode = this._btn_help.node;
    //     let param: CommonRulerHelperViewVo = {
    //         content: this.info.config[0][6],
    //         worldPos: btnNode.convertToWorldSpaceAR(cc.v2(0, 0)),
    //     }
    //     UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, param);
    // }


    _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    onItemOpenAniCompleteCallback() {
        // if (hasPlayAnimation) {
        if (this._targetIndex >= 0) {
            this._list_rewards.scrollToIndex(this._targetIndex, 0.4)
            //this._targetIndex = -1
        }
        // }
    }
}