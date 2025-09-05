import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../../../component/ui/tabbar/TabBarItemComponent";
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { ActivityImgLO } from "../../../../config/ActivityImgLO";
import { REWARD_STATUS, BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { Json } from "../../../../extension/basecore/Json";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { TaskView } from "../../../task/TaskView";
import { ActEntranceView } from "../../ActEntranceView";
import { ActivityConfig } from "../../ActivityConfig";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActView123Comp } from "../../component/ActView123Comp";
import { ActConfig386 } from "../../configs/ActConfig386";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView386BuyLevelView } from "./ActView386LevelBuyView";
import { ActView386RewView } from "./ActView386RewView";


enum Actview386ViewType {
    rew = 1,
    dayTask = 2,
    otherTask = 3
}


@RefClass
export class ActView386 extends ActivityBaseView {

    private _lb_time: cc.Label;
    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _btn_buy: CommonButtonComponent;
    private _btn_help: CommonButtonComponent;
    private timer_123

    private _lb_use: cc.Label;




    private _jumpBtn: GameButton;
    private allProgressNum: cc.Label;
    private bonus_points_pro_bar: cc.ProgressBar;

    private _img_title: GameSprite;
    private _img_pb_icon: GameSprite;
    private _lb_tip: GameLabel;

    private hasOneToGet = false

    private _targetIndex = -1
    private _orderCode = 0
    private _listTask: ScrollerListComponent<ActivityDataItem>;


    ///////////
    private _tabBar: TabBarComponent;
    private _curViewType: Actview386ViewType = Actview386ViewType.rew;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/386/ActView386`
        this.isOpaque = true
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);

        this._listTask = this.ResBase.getComponent("listTask", ScrollerListComponent);

        this._jumpBtn = this.ResBase.getComponent("jumpBtn", GameButton);
        this.allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);
        this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", cc.ProgressBar);
        this._lb_use = this.ResBase.getComponent("lb_use", cc.Label);


        this._img_title = this.ResBase.getComponent("img_title", GameSprite);
        this._img_pb_icon = this.ResBase.getComponent("img_pb_icon", GameSprite);
        this._lb_tip = this.ResBase.getComponent("lb_tip", GameLabel);

        this._list_rewards.setItemComponent(ActView123Comp);
        this._list_rewards.delayFrame = 3;
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._tabBarClick.bind(this);
    }



    private _initTabBar() {
        let icon = "resources/ui/common/btn/huodong_btn_anniu2";
        let icon2 = "resources/ui/common/btn/huodong_btn_anniu1";

        let listDatas: ITabBarItemData[] = [
            { index: Actview386ViewType.rew, text: '奖励', icon: icon, iconSelect: icon2 },
            { index: Actview386ViewType.dayTask, text: '每日任务', icon: icon, iconSelect: icon2 },
            { index: Actview386ViewType.otherTask, text: '成就任务', icon: icon, iconSelect: icon2 },
        ];
        let useIndex = this._curViewType ?? Actview386ViewType.rew;
        this._curViewType = undefined;
        this._tabBar.currentIndex = useIndex;
        this._tabBar.setData(listDatas);
        this._tabBarClick(useIndex);
    }
    private _tabBarClick(type: number, data?: ITabBarItemData) {
        if (type == this._curViewType) return;
        this._curViewType = type;
        this._updateViewByType();
    }

    private _updateViewByType() {
        if (this._curViewType == Actview386ViewType.rew) {
            this._list_rewards.scrollerView.node.active = true;
            this._listTask.scrollerView.node.active = false;
            this._updateListRew();
        }
        else if (this._curViewType == Actview386ViewType.dayTask) {
            this._list_rewards.scrollerView.node.active = false;
            this._listTask.scrollerView.node.active = true;
            this._updateTaskList();
        }
        else {
            this._list_rewards.scrollerView.node.active = false;
            this._listTask.scrollerView.node.active = true;
            this._updateTaskList();
        }
        this._updateTopInfo();

    }

    //////////////////////////////////////////////////////////////////125部分//////////////////////////////////////////////////////////////////////////////////////////////



    public initRunData(args?: any): void {
        this._orderCode = 0
        this._jumpBtn.node.active = false
    }

    public updateView(params?: any): void {
        super.updateView(params)
        super.decorateTitleImg(this._img_title)

        this._initTabBar();

        {
            let config = ActivityElementLO.get(this.code)
            if (config) {
                let c = Json.parse(config.element)
                this._img_pb_icon.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, c[0][0])
            } else {
                this._img_pb_icon.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, "llzl_icon_zlhz")

            }
        }
        this._updateRed();
    }

    private _updateListRew() {
        let data = this.data;

        if (Object.keys(data).length == 0) {
            setTimeout(() => {
                UIMgr.Ins.close(ActEntranceView)
            }, 0);
            return
        }
        let mainInfo = this.info.config


        let isPurchase = data.isPurchase
        let targeted: {
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        this.hasOneToGet = false
        let dataList = []
        let allConfig = mainInfo[0];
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


        // let expLeft = data.exp
        // if (curId >= levelConfs[levelConfs.length - 1][0]) {
        //     this.bonus_points_pro_bar.progress = 1
        //     this.allProgressNum.string = i18n('已满级')
        // }
        // else {
        //     let expRight = levelConfs[curId + 1][1]
        //     this.bonus_points_pro_bar.progress = expLeft / expRight
        //     this.allProgressNum.string = expLeft + '/' + expRight
        // }

        // this._updateTopInfo();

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

            } else {
                this._btn_buy.color = BTN_COLOR.YELLOW
                this._btn_buy.string = i18n`兑换等级`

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

            this._targetIndex = targetIndex
            if (this._targetIndex >= 0) {
                this._list_rewards.scrollToIndex(this._targetIndex, 0.4)

            }

        }


        this.decorateTimer_123(this._lb_time)
        this._lb_time.node.parent.active = true



    }


    private _updateTopInfo() {
        let data = this.data;
        let expLeft = data.exp;
        let curId = data.level;

        let mainInfo = this.info.config;



        let allConfig = mainInfo[0];
        let orderCode = data.orderCode || 1

        let config = allConfig[orderCode - 1]
        let levelConfs = config[5]
        if (curId >= levelConfs[levelConfs.length - 1][0]) {
            this.bonus_points_pro_bar.progress = 1
            this.allProgressNum.string = i18n('已满级')
        }
        else {
            let expRight = levelConfs[curId + 1][1]
            this.bonus_points_pro_bar.progress = expLeft / expRight
            this.allProgressNum.string = expLeft + '/' + expRight
        }
        this._lb_use.string = curId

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
            let info = this.info.config[0];
            //这个是28
            let needPassDay = info[0][8]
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

            let allConfig = this.info.config[0];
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

            UIMgr.Ins.open(ActView386BuyLevelView, UILayerType.View, { activityCode: this.code })
        } else {
            UIMgr.Ins.open(ActView386RewView, UILayerType.View, { activityCode: this.code })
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
                            jsonArgs: JSON.stringify({ id: 1, orderCode: data.ext.orderCode, level: 0 })
                        });
                        break
                    case REWARD_STATUS.RECEIVED:
                        UIMgr.Ins.open(ActView386RewView, UILayerType.View, { activityCode: this.code })
                        break
                }
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`等级不足`);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: 1, orderCode: data.ext.orderCode, level: 0 })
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


        this._jumpBtn.addListener(BtnEventType.OnTouchTap, this.openTaskView, this)
    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this._updateViewByType();
            this._updateRed();
        }
    }

    removeEvents(): void {
        super.removeEvents()


        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnActivateTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)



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











    //////////////////////////////////////////////////////////////////40部分//////////////////////////////////////////////////////////////////////////////////////////////

    private _updateTaskList() {
        let a = this._getTaskList();
        this._listTask.replaceAll(a);
    }


    private _getTaskList() {
        if (!this.code) return []
        let mainInfo = this.info.config;
        let info = mainInfo[1];
        let data = this.data
        if (!info || !data) return []

        let dataList = []
        let targeted = data.tasks
        let targetLength = Object.keys(targeted).length
        if (targetLength == 0) {
            targeted = []
        }
        let config = info[1]


        let allRoundCount = info[0]
        let curRound = 0
        let finishRound = 0
        // //let min = 0
        // let max = 9999999
        let oneRoundItemCount = config.length / allRoundCount


        let findInfoByCode: {} = {}
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j]
            findInfoByCode[temp.code] = temp
        }
        let findCur = false;
        if (targetLength != 0) {
            for (let i = 0; i < allRoundCount; i++) {
                if (findCur) break
                for (let j = 0; j < oneRoundItemCount; j++) {
                    let index = j + i * oneRoundItemCount
                    let configInfo = config[index]
                    let dataToIndex = findInfoByCode[configInfo[0]] ? findInfoByCode[configInfo[0]] : null

                    //只要有一个未领取(代表停止在当前层) 没数据等于进度0等于没领
                    if (!dataToIndex || !dataToIndex.targeted) {
                        findCur = true
                        curRound = i
                        break
                    }
                }
                //到达这里代表这一轮全部领取完毕
                if (!findCur) finishRound++
            }
        }

        curRound = finishRound

        //要减去每一档位的最大值
        let hasUsedNum = 0;
        if (finishRound > 0) {
            let finishRoundLastNum = oneRoundItemCount + (finishRound - 1) * oneRoundItemCount
            let lastConfig = config[finishRoundLastNum - 1];
            hasUsedNum = lastConfig[1][0]
        }

        if (finishRound >= allRoundCount) {
            //代表全部完成，减少一格，不然没数据了
            curRound--
        }

        let leftBorder = curRound * oneRoundItemCount;
        let rightBorder = (curRound + 1) * oneRoundItemCount

        //15   20
        for (let i = leftBorder; i < rightBorder; i++) {
            let item = config[i];
            if (this._curViewType == Actview386ViewType.dayTask && item[5] != 1) {
                continue;
            }

            if (this._curViewType == Actview386ViewType.otherTask && item[5] == 1) {
                continue;
            }

            let status = REWARD_STATUS.UNAVAILABLE
            let id = item[0]
            let target = item[1][0]
            let rewards = item[2]
            let title = item[4]
            let itemData = findInfoByCode[id] ? findInfoByCode[id] : null
            let curNum = itemData ? itemData.key : 0
            if (curNum >= target) {
                curNum = target;

                if (itemData) {
                    status = itemData.targeted ? REWARD_STATUS.RECEIVED : REWARD_STATUS.AVAILABLE
                }
            }

            let key = curNum - hasUsedNum
            let max = target - hasUsedNum
            if (status == REWARD_STATUS.RECEIVED) {
                key = null;
                max = null
            }

            let data: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: title ? title : i18n("未配置标题"),
                key: key,
                max: max,
                status: status,
                rewards: rewards,
                btnFunc: this.onBtnTap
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

    private onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: 2, code: data.id })
                })
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }
    }


    //////////////////////////////////////////////////////////////////红点部分//////////////////////////////////////////////////////////////////////////////////////////////



    private _updateRed() {
        let red1 = false;
        let red2 = false;
        let red3 = false;

        let configComp = ActivityConfig.Ins.getConfig(this.code) as ActConfig386;
        red1 = configComp._notice123(this.code);
        let cRedInfo = this._notice40(this.code);
        red2 = cRedInfo[0];
        red3 = cRedInfo[1];
        let chi = this._tabBar.node?.children;
        if (chi && chi.length > 0) {
            for (let i = 0; i < chi.length; i++) {
                let one = chi[i];
                let comp = one.getComponent(TabBarItemComponent);
                let redNode = one.children[3];
                if (redNode && comp) {
                    if (comp.data.index == Actview386ViewType.rew) {
                        redNode.active = red1;
                    }
                    else if (comp.data.index == Actview386ViewType.dayTask) {
                        redNode.active = red2;
                    }
                    else if (comp.data.index == Actview386ViewType.otherTask) {
                        redNode.active = red3;
                    }
                }
            }
        }

    }



    private _notice40(code: number): boolean[] {

        let info = ActivityModule.Ins.getInfo(code);
        let data = ActivityModule.Ins.getData(code);
        if (!info || !data) return [false, false];

        let targeted = data.tasks || {};
        let targetLength = Object.keys(targeted).length;
        if (targetLength == 0) {
            targeted = [];
        }

        let findInfoByCode: {} = {};
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j];
            findInfoByCode[temp.code] = temp;
        }

        let config = info.config[1][1];

        let find = false;
        let find2 = false;
        for (let i = 0; i < config.length; i++) {
            let configItem = config[i];


            let dataItem = findInfoByCode[configItem[0]] ? findInfoByCode[configItem[0]] : null;

            let targetNum = configItem[1][0];
            if (dataItem && (dataItem.key >= targetNum && !dataItem.targeted)) {
                if (find && find2) {
                    break;
                }
                if (configItem[5] == 1) {
                    find = true;
                }
                else {
                    find2 = true;
                }
            }
        }

        return [find, find2];

    }

}