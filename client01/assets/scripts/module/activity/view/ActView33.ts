
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EExpType_Exp_Enum } from "../../../proxy/proto/ExpProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ItemDetailView } from "../../common/entites/detail/ItemDetailView";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActView33Comp } from "../component/ActView33Comp";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView33BuyLevelView } from "./ActView33BuyLevelView";
import { ActView33RewardView } from "./ActView33RewardView";



@RefClass
export class ActView33 extends ActivityBasePanel {
    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _big_reward: ActView33Comp;

    private bonus_points_pro_bar: cc.ProgressBar;
    private allProgressNum: cc.Label;

    private _btn_buy: CommonButtonComponent;
    private _jumpBtn: CommonButtonComponent;
    private _btn_close: CommonButtonComponent;

    private _lb_tip: GameLabel;
    private _lb_top: cc.Label;
    private _lb_time: cc.Label;
    private _lb_use: cc.Label;
    private _mult_lb: cc.Label;

    private _img_title: GameSprite;

    private _dataList = [];
    private _preIndex = undefined;
    private timer_123 = undefined;

    private _targetIndex = -1

    private _orderCode = 0

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView33`
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._list_rewards.setItemComponent(ActView33Comp)
        this._big_reward = this.ResBase.getComponent("big_reward", ActView33Comp);

        this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", cc.ProgressBar);
        this.allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);

        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._jumpBtn = this.ResBase.getComponent("jumpBtn", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._lb_tip = this.ResBase.getComponent("tip_lb", GameLabel);
        this._lb_top = this.ResBase.getComponent("lb_top", cc.Label);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._lb_use = this.ResBase.getComponent("lb_use", cc.Label);
        this._mult_lb = this.ResBase.getComponent("mult_lb", cc.Label);

        this._img_title = this.ResBase.getComponent("img_title", GameSprite);

        this._list_rewards.delayFrame = 3
    }

    public initRunData(args?: any): void {
        this._orderCode = 0
    }

    addEvents(): void {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)
        this._jumpBtn.addListener(BtnEventType.OnTouchTap, this._onGetPathBtnTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        this._list_rewards.scrollerView.node.on('scrolling', this.onScrolling, this);
    }

    removeEvents(): void {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)
        this._jumpBtn.removeListener(BtnEventType.OnTouchTap, this._onGetPathBtnTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        this._list_rewards.scrollerView.node.off('scrolling', this.onScrolling, this);

        this._targetIndex = -1
        this.stopTimer_123()
    }

    public updateView(params?: any): void {
        super.updateView(params)
        this._updateList()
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
        let info = ActivityModule.Ins.getInfo(this.code)
        if (Object.keys(data).length == 0) {
            return
        }

        let isPurchase = data.isPurchase
        let targeted: {
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        this._dataList = []
        let allConfig = info.config
        let orderCode = data.orderCode || 1
        let config = allConfig.find((e) => {
            return e[0] == orderCode;
        });
        let curId = data.level

        this._lb_use.string = curId
        let levelConfs = config[5]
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
                this.close();
            }, 0);
            return
        }

        this._orderCode = orderCode

        let goodId = data.rechargeLevel
        let rewardConfigs = config[4]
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
                    isBigReward: a[3],
                    isEnd: false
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
            this._dataList.push(data)
        })


        this._dataList.sort((a, b) => {
            return a.id - b.id
        })

        this._list_rewards.replaceAll(this._dataList)


        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (!isPurchase) {
                this._btn_buy.color = BTN_COLOR.ACTIVITY1
                this._btn_buy.string = i18n`${goodInfo.price}元解锁`
                this._mult_lb.node.parent.active = true
            } else {
                this._btn_buy.color = BTN_COLOR.ACTIVITY1
                this._btn_buy.string = i18n`兑换等级`
                this._mult_lb.node.parent.active = false
            }
        } else {
            this._btn_buy.string = i18n`商品信息错误`
        }

        let targetIndex = -1
        for (let i = 0; i < this._dataList.length; i++) {
            let d = this._dataList[i]
            if (d.status == REWARD_STATUS.AVAILABLE || d.ext.status == REWARD_STATUS.AVAILABLE) {
                targetIndex = i
                break
            }
        }
        if (targetIndex < 0) {
            //没有可以领的
            for (let i = 0; i < this._dataList.length; i++) {
                let d = this._dataList[i]
                if (d.status != REWARD_STATUS.RECEIVED || d.ext.status != REWARD_STATUS.RECEIVED) {
                    targetIndex = i
                    break
                }
            }
        }
        if (targetIndex >= 0) {
            this._targetIndex = targetIndex
            this._list_rewards.scrollToIndex(this._targetIndex, 0.4)
        }

        this.decorateTimer_123(this._lb_time)
        this._lb_time.node.parent.active = true


        // 标题更新
        this.decorateTitle(this._lb_top);
        // 标题图更新
        this.decorateTitleImg(this._img_title);

        // 新战令在这里添加
        switch (this.code) {
            // 33
            case EActivityType_Activity_Enum.ModuleWarOrder:
                this._lb_use.node.parent.getComponent(GameSprite).source = `activity/ui/33/auto/common_icon_csgzl`
                this._lb_tip.string = i18n`Ps:每日挑战对手、日结算和周结算可获得经验`
                break;

            // 1033
            case EActivityType_Activity_Enum.TrialBossOrder:
                this._lb_use.node.parent.getComponent(GameSprite).source = `activity/ui/33/auto/common_icon_xsml`
                this._lb_tip.string = i18n`Ps:每日进行挑战BOSS和伤害达标可获得经验`;
                break;
            case EActivityType_Activity_Enum.DailyFortressWarOrder:
                this._lb_use.node.parent.getComponent(GameSprite).source = `activity/ui/33/auto/common_icon_xsml`
                this._lb_tip.string = i18n`Ps:进行柱的试炼可获得经验`;
                break;
        }

        TimeMgr.Ins.callLater(0.1, () => {
            this.onScrolling(true);
        });
    }

    /**
     * 更新购买按钮（是否可以购买等级）
     */
    private _updateBuyLevelButton() {
        let data = this.data
        if (data.isPurchase) {
            let info = this.info
            let allConfig = info.config
            let orderCode = data.orderCode || 1
            let config = allConfig.find((e) => {
                return e[0] == orderCode;
            });

            // 需要的天数
            let needPassDay = config[8]
            let start = data.triggerDt
            let serverTime = TimerManager.Ins.getServerTime()
            let pass = serverTime - start

            let day = Math.floor((pass) / (60 * 60 * 24))
            if (day >= needPassDay - 1) {
                this._btn_buy.node.active = true
            }
            else {
                this._btn_buy.node.active = false
            }
        }
        else {
            this._btn_buy.node.active = true
        }
    }


    /* ---------- ---------- 按钮回调 Part Begin ---------- ---------- */

    /**
     * 购买战令、购买等级按钮
     */
    private _onBtnActivateTap() {
        let data = ActivityModule.Ins.getData(this.code)
        let isPurchase = data.isPurchase
        if (isPurchase) {
            let cur = data.level

            let allConfig = this.info.config
            let orderCode = data.orderCode || 1
            let config = allConfig.find((e) => {
                return e[0] == orderCode;
            });
            let levelConfig = config[5]
            levelConfig.sort((a, b) => {
                return a[0] - b[0]
            })
            let max = levelConfig[levelConfig.length - 1][0]
            if (cur >= max) {
                PopMgr.Ins.show(i18n('已经最大级了'))
                return
            }

            UIMgr.Ins.open(ActView33BuyLevelView, UILayerType.View, { activityCode: this.code })
        } else {
            UIMgr.Ins.open(ActView33RewardView, UILayerType.View, { activityCode: this.code })
        }
    }

    /**
     * 领取奖励按钮
     */
    private _onRewardBtnTap(data: ActivityDataItem) {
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
                        UIMgr.Ins.open(ActView33RewardView, UILayerType.View, { activityCode: this.code })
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


    /**
     * 当滚动页面时调用设置底部奖励显示
     * @param force 是否强制更新一次，用于打开页面的时候
     */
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
            activityCode: show.data,
            id: show.id,
            title: "",
            status: show.status,
            rewards: show.rewards,
            ext: {
                status: show.ext.status,
                rewards: show.ext.rewards,
                orderCode: show.ext.orderCode,
                isPurchase: show.ext.isPurchase,
                isBigReward: show.ext.isBigReward,
                isEnd: true
            },
            btnFunc: this._onRewardBtnTap
        }

        if (force == true) {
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

    /**
     * 点击加号的经验获取界面
     * 新战令在这里添加
     */
    private _onGetPathBtnTap() {
        let data: IEntityDataLoader = undefined;
        switch (this.code) {
            // 33
            case EActivityType_Activity_Enum.ModuleWarOrder: {
                data = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeExp, EExpType_Exp_Enum.EExpTypeSeasonArenaWarOrder);
                break;
            }
            // 1033
            case EActivityType_Activity_Enum.TrialBossOrder: {
                data = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeExp, EExpType_Exp_Enum.EExpTypeTrialBossWarOrder);
                break;
            }
            case EActivityType_Activity_Enum.DailyFortressWarOrder: {
                data = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeExp, EExpType_Exp_Enum.EExpTypeDailyFortressWarOrder);
                break;
            }
        }
        JumpMgr.Ins.jumpTo(ItemDetailView, { data: data, showAccess: true });
    }

    /**
     * 关闭按钮点击
     */
    private _onBtnCloseTap() {
        this.close();
    }

    /* ---------- ---------- 计时器 Part Begin ---------- ---------- */

    protected decorateTimer_123(lb_time: cc.Label) {
        this.stopTimer_123();

        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        if (leftTime <= 0) {
            TimeMgr.Ins.callLater(1, () => {
                ActivityProxy.Ins.GetCommonActivityInfoListRequest({ codes: new List<number>(this.code) });
            })
            this.close();
            return;
        }

        this._updateBuyLevelButton()
        lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)

        this.timer_123 = setInterval(() => {
            leftTime--
            if (leftTime <= 0) {
                TimeMgr.Ins.callLater(1, () => {
                    ActivityProxy.Ins.GetCommonActivityInfoListRequest({ codes: new List<number>(this.code) });
                })
                this.close();
                return;
            }
            this._updateBuyLevelButton()
            lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        }, 1000)
    }
    protected stopTimer_123() {
        if (this.timer_123) {
            clearInterval(this.timer_123)
            this.timer_123 = 0
        }
    }
}