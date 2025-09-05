import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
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
export class ActView368 extends ActivityBaseView {


    private _btn_rank_person: CommonButtonComponent;
    private _btn_rank_guild: CommonButtonComponent;
    //  private _ColorBtn: CommonButtonComponent;

    private _ActView23Self: ActView23ItemComp;
    private _lb_time_23: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _bg_1: ActView23BgComp;
    private _bg_2: ActView23BgComp;
    // private _btn_Touch1: GameButton;
    // private _btn_Touch10: GameButton;
    private _timeNode: GameSprite;



    private _ActView23Item1: ActView23ItemComp;
    private _ActView23Item2: ActView23ItemComp;
    private _ActView23Item3: ActView23ItemComp;
    private _ActView23Item4: ActView23ItemComp;
    private _ActView23Item5: ActView23ItemComp;
    private _ActView23Item6: ActView23ItemComp;

    private _uiSpine_1: GameSpine;

    private _btnRun1: ColorCostBtnComponent;
    private _btnRun10: ColorCostBtnComponent;

    private _timer_lucky: NodeJS.Timer = undefined

    private _compList = new List<ActView23ItemComp>()


    private _rewardList: ScrollerListComponent<any>;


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


    private _timer: number = 0;

    /**第一次进入 */
    private _isFirstEnter: boolean = false

    /**保存本地的key */
    private timerDataKey = "timerDataKey";

    private _oneRoundHandle_23: NodeJS.Timer = undefined


    init(root: cc.Node) {
        super.init(root)
        this._btn_rank_person = this.ResBase.getComponent("btn_rank_person", CommonButtonComponent);
        this._btn_rank_guild = this.ResBase.getComponent("btn_rank_guild", CommonButtonComponent);
        // this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

        this._ActView23Self = this.ResBase.getComponent("ActView23Self", ActView23ItemComp);
        this._ActView23Self.node.opacity = 0;
        this._lb_time_23 = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._bg_2 = this.ResBase.getComponent("bg_2", ActView23BgComp);
        this._bg_1 = this.ResBase.getComponent("bg_1", ActView23BgComp);
        // this._btn_Touch1 = this.ResBase.getComponent("btn_Touch1", GameButton);
        // this._btn_Touch10 = this.ResBase.getComponent("btn_Touch10", GameButton);
        this._uiSpine_1 = this.ResBase.getComponent("uiSpine_1", GameSpine);

        this._compList.clear()
        for (let i = 0; i < 6; i++) {
            this[`_ActView23Item${i + 1}`] = this.ResBase.getComponent(`ActView23Item${i + 1}`, ActView23ItemComp);
            this[`_ActView23Item${i + 1}`].node.opacity = 0
            this._compList.push(this[`_ActView23Item${i + 1}`])
        }


        this._rewardList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._rewardList.setItemComponent(BaseItem);

        this._btnRun1 = this.ResBase.getComponent("ColorBtn1", ColorCostBtnComponent);
        this._btnRun10 = this.ResBase.getComponent("ColorBtn10", ColorCostBtnComponent);


        this._timeNode = this.ResBase.getComponent("timeNode", GameSprite);
        this._btn_rank_guild.node.active = this._timeNode.node.active = false;


        let serverTime = new Date(TimerManager.Ins.getServerTime(false));
        let t = serverTime.getTime() / 1000;
        let isdata = UserCacheMgr.Ins.getData(this.timerDataKey);
        //@ts-ignore
        if (isdata && serverTime.getTime() / 1000 - isdata.Time > 5 * 60) {
            TimeMgr.Ins.remove(this._timer)
            this.updateView(this.code)
            UserCacheMgr.Ins.saveData(this.timerDataKey, { Time: t });

            this._timer = TimeMgr.Ins.callInterval(5 * 60, () => {
                this.updateView(this.code)
                UserCacheMgr.Ins.saveData(this.timerDataKey, { Time: t });

            })
        } else {
            this._timer = TimeMgr.Ins.callInterval(5 * 60, () => {
                this.updateView(this.code)

                UserCacheMgr.Ins.saveData(this.timerDataKey, { Time: t });
            })
        }


    }


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/Actview368';
    }


    addEvents() {
        // super.addEvents()这个活动不需要调用父类
        this._btn_rank_person.addListener(BtnEventType.OnTouchTap, this.openRankView, this)
        // this._btn_rank_guild.addListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._btnRun1.addListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        this._btnRun10.addListener(BtnEventType.OnTouchTap, this.btnCallBack10, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.refreshRank, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)

    }

    removeEvents() {
        super.removeEvents()
        this._btn_rank_person.removeListener(BtnEventType.OnTouchTap, this.openRankView, this)
        // this._btn_rank_guild.removeListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._btnRun1.removeListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        this._btnRun10.removeListener(BtnEventType.OnTouchTap, this.btnCallBack10, this)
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

        this.closeThisView()
    }



    public commonOperationHandle_23(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        //活动不同
        if (code && code == EActivityType_Activity_Enum.NewNormalDraw2) {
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

        let info = ActivityModule.Ins.getInfo(this.code);
        let content = JSON.parse(info.content);
        let rewards = content?.t_reward_n;
        // let temp: IEntityData[] = [];
        // for (let i = 0, len = data.length; i < len; i++) {
        //     temp.push(data[i].rewards);
        // }
        // this._rewardList.replaceAll(temp);

        // this._rewardList.dataProvider = GeneralConfig.convertRewardList(reward);

        let dataList: IEntityData[] = [];
        rewards.forEach((e: any) => {
            dataList.push({
                type: e?.rewards[0][0],
                code: e?.rewards[0][1],
                num: e?.rewards[0][2],
            });
        });
        this._rewardList.dataProvider = dataList;

        this.updateBtn();
    }

    updateBtn() {
        let actCode = EActivityType_Activity_Enum.NewNormalDraw2;
        let info = ActivityModule.Ins.getInfo(actCode)
        let content = info.config?.t_const?.cost[0];
        let type = content[0]
        let code = content[1]
        let num = content[2]

        let data: IEntityData = {
            type: type,
            code: code,
            num: num
        }
        this._btnRun1.cost = data

        let data1: IEntityData = {
            type: type,
            code: code,
            num: num * 10
        }
        this._btnRun10.cost = data1;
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
                this._bg_1.setSpeed(50)
                this._bg_2.setSpeed(50)
                this.moveEnd()
                this.stopTimer()

            }, 1000)
        }
        else {
            this._bg_1.setSpeed(50)
            this._bg_2.setSpeed(50)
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
        // let data: Actview88UseViewData = this.getDataList()
        // UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
        this.onBtnBuyTap(1);
    }

    btnCallBack10() {
        // let data: Actview88UseViewData = this.getDataList(10)
        // UIMgr.Ins.open(Actview88UseView, UILayerType.View, data);
        this.onBtnBuyTap(10);

    }

    onBtnBuyTap(buyNum: number) {
        let code = EActivityType_Activity_Enum.NewNormalDraw2;
        let info = ActivityModule.Ins.getInfo(code)
        let content = info.config?.t_const?.cost[0];
        let costCode = content[1];

        let costs = [[3, costCode, 1]];
        if (EntityDataLoader.Ins.checkEnough(costs, true)) {
            ActivityModule.Ins.doCommonOperation({
                code: code,
                jsonArgs: JSON.stringify({ id: undefined, num: buyNum })
            });
        }
    }


    // /**活动25*/
    // public getDataList(num: number = 1) {
    //     let code = EActivityType_Activity_Enum.NewNormalDraw2;
    //     let info = ActivityModule.Ins.getInfo(code)
    //     let content = info.config?.t_const?.cost[0];
    //     let costCode = content[1];

    //     let data: Actview88UseViewData = {
    //         activityCode: code,
    //         id: undefined,
    //         title: undefined,
    //         key: 0,
    //         max: 99999,
    //         rewards: [[3, costCode, 1]],
    //         status: undefined,
    //         ext: [[3, costCode, 1]],
    //         btnFunc: undefined,
    //         btn_buyText: i18n('使用'),
    //         tittleText: i18n('加能量'),
    //         showResourseBar: true,
    //         showAdd10: true,
    //         curNum: num
    //     }
    //     return data
    // }

    /**移动结束 */
    moveEnd() {
        this.showAllRank()
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
        this._uiSpine_1.node.active = false
        if (this._endData) {
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })
            this.updateView(this.code)
        }
    }


    /**快速背景移动 */
    FastBgMove() {
        this._bg_1.setSpeed(520)
        this._bg_2.setSpeed(520)
    }






    closeThisView() {
        TimeMgr.Ins.remove(this._timer)

        let serverTime = new Date(TimerManager.Ins.getServerTime(false));
        let t = serverTime.getTime() / 1000;
        UserCacheMgr.Ins.saveData(this.timerDataKey, { Time: t });
        //super.close()
    }

    /**排名界面 */
    openRankView() {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "RankingTypeActivity368" });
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
        this._ActView23Self.setFloatTime(num)
    }



}

