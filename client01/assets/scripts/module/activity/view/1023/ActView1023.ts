import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../../proxy/proxy/ActivityProxy";
import { CommonModule } from "../../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { PlayerModule } from "../../../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView23RankRewardSubView } from "../ActView23RankRewardSubView";
import { Actview88UseView, Actview88UseViewData } from "../Actview88UseView";
import { ActView1023ItemComp, ActView1023ItemCompData } from "./ActView1023ItemComp";



@RefClass
export class Actview1023 extends ActivityBaseView {
    private _btn_rank_person: CommonButtonComponent;
    private _btn_rank_guild: CommonButtonComponent;
    private _lb_time_23: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _ColorBtn: ColorCostBtnComponent;


    private _ActView99Item1: ActView1023ItemComp;
    private _ActView99Item2: ActView1023ItemComp;
    private _ActView99Item3: ActView1023ItemComp;
    /**这个是自己正常情况*/
    private _ActView99Item4: ActView1023ItemComp;


    private _ActView99Item5: ActView1023ItemComp;
    private _ActView99Item6: ActView1023ItemComp;
    private _ActView99Item7: ActView1023ItemComp;

    private _sp_use: GameSpine;



    private _timer_lucky: NodeJS.Timer = undefined

    private _compList = new List<ActView1023ItemComp>()

    /**全部数据 */
    private _rank7Data: any[] = []


    private _endData: RewardList = undefined
    private _bg_black: cc.Node;
    private _tips: cc.Node;

    /**数据对应 */
    private _name_dataDic = new Dictionary<string, ActView1023ItemCompData>()

    private _first: boolean = false
    init(root: cc.Node) {
        super.init(root)
        this._btn_rank_person = this.ResBase.getComponent("btn_rank_person", CommonButtonComponent);
        this._btn_rank_guild = this.ResBase.getComponent("btn_rank_guild", CommonButtonComponent);


        this._lb_time_23 = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._sp_use = this.ResBase.getComponent("sp_use", GameSpine);

        this._tips = this.ResBase.getNode("tips");


        this._compList.clear()
        for (let i = 0; i < 7; i++) {
            this[`_ActView99Item${i + 1}`] = this.ResBase.getComponent(`ActView99Item${i + 1}`, ActView1023ItemComp);
            this[`_ActView99Item${i + 1}`].node.opacity = 0
            this._compList.push(this[`_ActView99Item${i + 1}`])
        }
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", ColorCostBtnComponent);
        this._bg_black = this.ResBase.getNode("bg_black");

    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/1023/Actview1023'
    }


    addEvents() {
        // super.addEvents()这个活动不需要调用父类
        this._btn_rank_person.addListener(BtnEventType.OnTouchTap, this.openRankView, this)
        this._btn_rank_guild.addListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._ColorBtn.addListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.refreshRank, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._bg_black.on(cc.Node.EventType.TOUCH_END, this.moveEnd, this)
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.rewViewClose, this);

    }

    removeEvents() {
        super.removeEvents()
        this._btn_rank_person.removeListener(BtnEventType.OnTouchTap, this.openRankView, this)
        this._btn_rank_guild.removeListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnTouchEndHandler, this)
        this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.refreshRank, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._bg_black.off(cc.Node.EventType.TOUCH_END, this.moveEnd, this)
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.rewViewClose, this);

        this.stopTimer_lucky()
        this._rank7Data = undefined
        this._endData = undefined
        if (this._sp_use) {
            this._sp_use.node.active = false
            this._sp_use.setCompleteListener(null)
        }
        if (this._bg_black) {
            this._bg_black.active = false
        }
        if (this._tips) {
            this._tips.active = false
        }
        this._name_dataDic.clear()

    }


    public commonOperationHandle_23(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        //活动不同
        if (code && code == 1025 && (this.code == EActivityType_Activity_Enum.ThanksgivingFeast)) {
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

        if (this._sp_use) {
            this._sp_use.node.active = false
        }
        if (this._bg_black) {
            this._bg_black.active = false
        }
        if (this._tips) {
            this._tips.active = false
        }
        this._first = true
        ActivityProxy.Ins.GetCommonActivityInfoRequest({ code: this.code }, [{ code: this.code }])
    }

    /**主动更新排名(每次进入游戏) */
    refreshRank(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.decorateTimer_lucky()
            let data = this.data
            this._rank7Data = undefined
            this._name_dataDic.clear()
            if (args[1] && data.ranks) {
                this._rank7Data = data.ranks
            }
            this.rankData_rank()
            this.updateCost()
        }
    }

    //只要自己不是倒数后3个，就直接排序赋值数据
    rankData_rank() {
        if (this._rank7Data && this._rank7Data.length > 0) {
            this._rank7Data.sort((a, b) => {
                return a.rank - b.rank
            })
       
             //直接赋值,
             for (let i = 1; i < 8; i++) {
                // let comp: ActView1023ItemComp = this[`_ActView99Item${i}`]
                let data: ActView1023ItemCompData = {
                    rankData: this._rank7Data[i - 1] ?? undefined
                }
                // comp.data = data
                this._name_dataDic.setValue(`_ActView99Item${i}`, data)
            }
        }
        else {
            //全部空
            for (let i = 1; i < 8; i++) {
                // let comp: ActView1023ItemComp = this[`_ActView99Item${i}`]
                let data: ActView1023ItemCompData = {
                    rankData: undefined,
                }
                // comp.data = data
                this._name_dataDic.setValue(`_ActView99Item${i}`, data)

            }
        }




        if (!this._first) {
            this._bg_black.active = true
            this._sp_use.node.active = true
            this._tips.active = true
            this._sp_use.play('daiji', false, true)
            this._sp_use.setCompleteListener(() => {
                this.moveEnd()
                this._sp_use.setCompleteListener(null)
            })
        }
        else {
            this._first = false
            this._name_dataDic.foreach((key, value) => {
                let comp: ActView1023ItemComp = this[key]
                comp.data = value
            })
        }
    }




    ///////////////////////////////////////////////////////////下面可以复用//////////////////////////////////////////////////////////////
    /**按钮回调的(活动1025),这里的加能量就是一个活动了 */
    btnCallBack() {
        let data: Actview88UseViewData = this.getDataList()
        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
    }


    updateCost() {
        let code = 1025
        let info = ActivityModule.Ins.getInfo(code)
        let content = info.config
        let costCode = content[0];
        let data: IEntityData = {
            type: 3,
            code: costCode,
            num: 1
        }
        this._ColorBtn.cost = data
        this._ColorBtn.string = i18n('吃烤鸡')
    }

    public getDataList() {
        let code = 1025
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
            btn_buyText: i18n('吃'),
            tittleText: i18n('吃烤鸡'),
            showResourseBar: true,
            showAdd10: true
        }
        return data
    }
    /**移动结束 */
    moveEnd() {
        this._sp_use.setCompleteListener(null)
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
        this._sp_use.node.active = false
        this._bg_black.active = false
        this._tips.active = false
        if (this._endData) {
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })
            this._endData = undefined
        }
    }

    /**界面关闭刷新数据 */
    rewViewClose() {
        this._name_dataDic.foreach((key, value) => {
            let comp: ActView1023ItemComp = this[key]
            //设置一个动作，去移到
            comp.actionFunc(value)
        })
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
    /**排名界面 */
    openRankView() {

        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "RankingTypeActivity1023" });
    }
    /*奖励界面 */
    private _onRewardDetailBtnTouchEndHandler() {

        UIMgr.Ins.open(ActView23RankRewardSubView, UILayerType.View, 1023)
    }
    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }
}


     // //只要自己不是后面3个就赋值排序
            // let find = false
            // let id = PlayerModule.Ins.playerInfo.playerId
            // for (let i = 4; i < this._rank7Data.length; i++) {
            //     if (this._rank7Data[i].playerBaseInfo.playerId == id) {
            //         find = true
            //         break
            //     }
            // }
            // if (!find) {
            //     //直接赋值,
            //     for (let i = 1; i < 8; i++) {
            //         // let comp: ActView1023ItemComp = this[`_ActView99Item${i}`]
            //         let data: ActView1023ItemCompData = {
            //             rankData: this._rank7Data[i - 1] ?? undefined
            //         }
            //         // comp.data = data
            //         this._name_dataDic.setValue(`_ActView99Item${i}`, data)
            //     }
            // }
            // else {
            //     //自己是后面3名，把自己变成第四名，顶部去除只留四个数据
            //     //let newRank = [];
            //     // let self = false
            //     // let num = 0
            //     // for (let i = this._rank7Data.length - 1; i > 0; i--) {
            //     //     let data = this._rank7Data[i]
            //     //     newRank.push(data)
            //     //     if (self) {
            //     //         num++
            //     //         if (num >= 3) break
            //     //     }
            //     //     if (data.playerBaseInfo.playerId == id) self = true
            //     // }
            //     // newRank.sort((a, b) => {
            //     //     return a.rank - b.rank
            //     // })
            //     for (let i = 1; i < 8; i++) {
            //         // let comp: ActView1023ItemComp = this[`_ActView99Item${i}`]
            //         let data: ActView1023ItemCompData = {
            //             rankData: newRank[i - 1] ?? undefined,
            //         }
            //         // comp.data = data
            //         this._name_dataDic.setValue(`_ActView99Item${i}`, data)
            //     }
            // }
