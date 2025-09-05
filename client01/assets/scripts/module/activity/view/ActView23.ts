import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView23BgComp } from "../component/ActView23BgComp";
import { ActView23ItemComp, ActView23ItemCompData } from "../component/ActView23ItemComp";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView23RankRewardSubView } from "./ActView23RankRewardSubView";
import { Actview88UseView, Actview88UseViewData } from "./Actview88UseView";
@RefClass
export class Actview23 extends ActivityBaseView {
    // 背景移动速度常量
    private readonly bg_move_speed_slow = 100;
    private readonly bg_move_speed_fast = 500;

    private _btn_rank_person: CommonButtonComponent;
    private _btn_rank_guild: CommonButtonComponent;
    //  private _ColorBtn: CommonButtonComponent;

    private _ActView23Self: ActView23ItemComp;
    private _lb_time_23: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _bg_1: ActView23BgComp;
    private _bg_2: ActView23BgComp;
    private _btn_Touch: GameButton;

    private _ActView23Item1: ActView23ItemComp;
    private _ActView23Item2: ActView23ItemComp;
    private _ActView23Item3: ActView23ItemComp;
    private _ActView23Item4: ActView23ItemComp;
    private _ActView23Item5: ActView23ItemComp;
    private _ActView23Item6: ActView23ItemComp;

    private _uiSpine_1: GameSpine;

    private _timer_lucky: NodeJS.Timer = undefined

    private _compList = new List<ActView23ItemComp>()

    /**自己数据 */
    private _selfData = undefined

    /**周围6个和自己的数据总和 */
    private _rank7Data: [any] = undefined

    /**比自己前的数据 */
    private _rankPre = new List<any>()
    /**比自己后的数据 */
    private _rankAft = new List<any>()

    /**除了自己的其他数据 */
    private _rankOther = new List<any>()

    private _endData: RewardList = undefined

    /**第一次进入 */
    private _isFirstEnter: boolean = false

    private _oneRoundHandle_23: NodeJS.Timer = undefined

    init(root: cc.Node) {
        super.init(root)
        this._btn_rank_person = this.ResBase.getComponent("btn_rank_person", CommonButtonComponent);
        this._btn_rank_guild = this.ResBase.getComponent("btn_rank_guild", CommonButtonComponent);
        // this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

        this._ActView23Self = this.ResBase.getComponent("ActView23Self", ActView23ItemComp);
        this._ActView23Self.node.opacity = 0
        this._lb_time_23 = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._bg_2 = this.ResBase.getComponent("bg_2", ActView23BgComp);
        this._bg_1 = this.ResBase.getComponent("bg_1", ActView23BgComp);
        this._btn_Touch = this.ResBase.getComponent("btn_Touch", GameButton);
        this._uiSpine_1 = this.ResBase.getComponent("uiSpine_1", GameSpine);

        this._compList.clear()
        for (let i = 0; i < 6; i++) {
            this[`_ActView23Item${i + 1}`] = this.ResBase.getComponent(`ActView23Item${i + 1}`, ActView23ItemComp);
            this[`_ActView23Item${i + 1}`].node.opacity = 0
            this._compList.push(this[`_ActView23Item${i + 1}`])
        }
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/Actview23'
    }

    addEvents() {
        // super.addEvents()这个活动不需要调用父类
        this._btn_rank_person.addListener(BtnEventType.OnTouchTap, this.openRankView, this)
        this._btn_rank_guild.addListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._btn_Touch.addListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.refreshRank, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)

    }

    removeEvents() {
        super.removeEvents()
        this._btn_rank_person.removeListener(BtnEventType.OnTouchTap, this.openRankView, this)
        this._btn_rank_guild.removeListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._btn_Touch.removeListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.refreshRank, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)

        this.stopTimer_lucky()
        this.stopTimer()
        this._isFirstEnter = false
        this._rankOther.clear()
        this._rank7Data = undefined
        this._rankAft.clear()
        this._rankPre.clear()
        this._endData = undefined
        if (this._uiSpine_1) {
            this._uiSpine_1.node.active = false
        }
    }

    public commonOperationHandle_23(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        //活动不同
        if (code && code == EActivityType_Activity_Enum.NationalExchange && this.code == EActivityType_Activity_Enum.ResourceRanking) {
            let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
            this._endData = undefined
            if (s2c.clientReward) {
                let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
                this._endData = rewardList.rewardList
            }
        }
    }

    public updateView(args: any): void {
        super.updateView(args)
        if (this._uiSpine_1) {
            this._uiSpine_1.node.active = false

        }
        this._isFirstEnter = true
        ActivityProxy.Ins.GetCommonActivityInfoRequest({ code: this.code }, [{ code: this.code }])

    }

    /**主动更新排名(每次进入游戏) */
    refreshRank(source: any, args: any[]) {
        let code = args[0]

        if (code == this.code) {
            this.decorateTimer_lucky()
            let data = this.data
            if (args[1] && data.ranks) {
                this._rank7Data = undefined
                this._selfData = undefined
                this._rank7Data = data.ranks
            }
            else {
                this._rank7Data = undefined
                this._selfData = undefined
            }
            this.rankPCallBack()
        }
    }

    /**排名数据处理 */
    rankPCallBack() {
        let id = PlayerModule.Ins.playerInfo.playerId
        this._selfData = undefined
        this._rankAft.clear();
        this._rankPre.clear()
        this._rankOther.clear()

        if (this._rank7Data && this._rank7Data.length > 0) {
            this._rank7Data.forEach((value) => {
                if (value.playerBaseInfo.playerId == id) {
                    this._selfData = value
                }
                else {
                    this._rankOther.push(value)
                }
            })
        }
        this.updateSelf()

        if (this._selfData) {
            this._rankOther.forEach((value) => {
                if (!this._selfData || (value.rank < this._selfData.rank)) {
                    this._rankPre.push(value)
                }
                else {
                    this._rankAft.push(value)
                }
            })
            if (this._rankPre.length > 1) {
                //从小到大排名
                this._rankPre.sort((a, b) => {
                    return a.rank - b.rank
                })
            }
            if (this._rankAft.length > 1) {
                //从大到小排名
                this._rankAft.sort((a, b) => {
                    return b.rank - a.rank
                })
            }
        }

        this.setShowItemData()
        if (!this._isFirstEnter) {
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
            this.FastBgMove()
            this.hideAllRank()
            this.stopTimer()
            this._uiSpine_1.node.active = true
            this._oneRoundHandle_23 = setTimeout(() => {
                //移动结束
                this._bg_1.setSpeed(this.bg_move_speed_slow);
                this._bg_2.setSpeed(this.bg_move_speed_slow);
                this._ActView23Self.moveFast(false);
                this.moveEnd()
                this.stopTimer()
            }, 1000)
        }
        else {
            this._bg_1.setSpeed(this.bg_move_speed_slow);
            this._bg_2.setSpeed(this.bg_move_speed_slow);
            this._ActView23Self.moveFast(false);
        }
        if (this._isFirstEnter) {
            this._isFirstEnter = false
        }
    }

    /**定时器 */
    stopTimer() {
        if (this._oneRoundHandle_23) {
            clearInterval(this._oneRoundHandle_23);
            this._oneRoundHandle_23 = undefined
        }
    }

    /**给周围6个设置数据*/
    setShowItemData() {
        if (this._selfData) {
            //离我最近的开始给数据
            for (let i = 3; i > 0; i--) {
                let comp: ActView23ItemComp = this[`_ActView23Item${i}`]
                let data: ActView23ItemCompData = {
                    rankData: this._rankPre.pop() ?? undefined
                }
                comp.data = data

            }

            //离我最近的开始给数据
            for (let i = 4; i < 7; i++) {
                let comp: ActView23ItemComp = this[`_ActView23Item${i}`]
                let data: ActView23ItemCompData = {
                    rankData: this._rankAft.pop() ?? undefined
                }
                comp.data = data
            }
        }
        else {
            //没数据的时候
            if (this._rankOther.length > 1) {
                this._rankOther.sort((a, b) => {
                    return a.rank - b.rank
                })
            }
            //全部比我大，
            for (let i = 0; i < 6; i++) {
                let comp: ActView23ItemComp = this[`_ActView23Item${i + 1}`]
                let data = this._rankOther.get(i) ?? undefined

                let need: ActView23ItemCompData = {
                    rankData: data
                }
                comp.data = need
            }
        }
    }

    /**更新自己 */
    updateSelf() {
        let data: ActView23ItemCompData = {
            rankData: this._selfData
        }
        this._ActView23Self.data = data
    }

    /**按钮回调的(活动25),这里的加能量就是一个活动了 */
    btnCallBack() {
        let data: Actview88UseViewData = this.getDataList()
        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
    }

    /**活动25*/
    public getDataList() {
        let code = EActivityType_Activity_Enum.NationalExchange
        let info = ActivityModule.Ins.getInfo(code)
        let content = info.config
        let costCode = content[0];

        let data: Actview88UseViewData = {
            activityCode: code,
            id: undefined,
            title: undefined,
            key: 0,
            max: 99999,
            rewards: [[3, costCode, 1]],
            status: undefined,
            ext: [[3, costCode, 1]],
            btnFunc: undefined,
            btn_buyText: i18n('使用'),
            tittleText: i18n('击鼓前进'),
            showResourseBar: true,
            showAdd10: true
        }
        return data
    }

    /**移动结束 */
    moveEnd() {
        this.showAllRank()
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
        this._uiSpine_1.node.active = false
        if (this._endData) {
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })

        }
    }

    /**快速背景移动 */
    FastBgMove() {
        this._bg_1.setSpeed(this.bg_move_speed_fast);
        this._bg_2.setSpeed(this.bg_move_speed_fast);
        this._ActView23Self.moveFast(true);
    }

    closeThisView() {
        super.close()
    }

    /**排名界面 */
    openRankView() {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "RankingTypeActivity23" });
    }
    /*奖励界面 */
    private _onRewardDetailBtnTouchEndHandler() {
        UIMgr.Ins.open(ActView23RankRewardSubView, UILayerType.View)
    }

    decorateTimer_lucky() {
        if (this._timer_lucky) {
            clearInterval(this._timer_lucky)
            this._timer_lucky = undefined
        }

        let time1 = TimerManager.Ins.getServerTime(false);
        let time2 = new Date(time1 * 1000)
        time2.setHours(23, 59, 59, 999);
        let b = time2.getTime()
        let leftTime = (b / 1000 - time1)

        this._lb_time_23.string = TimerManager.Ins.getFormatBySecond1(leftTime)
        this._timer_lucky = setInterval(() => {
            leftTime--
            this._lb_time_23.string = TimerManager.Ins.getFormatBySecond1(leftTime)
        }, 1000)
    }

    stopTimer_lucky() {
        if (this._timer_lucky) {
            clearInterval(this._timer_lucky)
            this._timer_lucky = undefined
        }
    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    hideAllRank() {
        this._compList.forEach((value) => {
            value.RankNode.opacity = 0
        })
        this._ActView23Self.RankNode.opacity = 0
        this.setFloatTime(0.1)
    }

    showAllRank() {
        this._ActView23Self.RankNode.opacity = 255
        this._compList.forEach((value) => {
            value.RankNode.opacity = 255
        })
        this.setFloatTime(0.9)
    }

    /**浮动移动 */
    setFloatTime(num: number) {
        // this._ActView23Self.setFloatTime(num)
    }
}

