import { ConstLO } from "../../../config/ConstLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { TournamentModule } from "../TournamentModule";
import { TournamentModuleEventType, TournamentStageTimeType, TournamentStageType } from "../TournamentModuleEventType";
import { TournamentView } from "./TournamentView";

enum stageColor{
    waitStage = "ff7af4", //匹配
    signUpStage = "5bffee", //报名
    matchStage = "6dffab",  //进行中
}

@RefClass
export class TournamentEntranceView extends BaseView {

    private _midLb1: GameLabel;
    private _midLb2: GameLabel;
    private _timePreLb: GameLabel;
    private _timeLbuse: GameLabel;
    private _down_Lb: GameLabel;
    private _down_DescLb: GameLabel;
    private _areaTxt: GameLabel;
    private _rankBtn: CommonButtonComponent;
    private _enterBtn: CommonButtonComponent;
    private _enterBtnLabel: GameLabel;
    private _lb_registered: GameLabel;
    private _closeBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;

    private timeouts: number;
    private timeouts2: number;

    public constructor() {
        super()
        this.skinName = 'Tournament/prefabs/views/TournamentEntranceView';
        this.isOpaque = true;
        
    }
    public init(root: cc.Node) {
        super.init(root);

        this._midLb1 = this.ResBase.getComponent("midLb1", GameLabel);
        this._midLb2 = this.ResBase.getComponent("midLb2", GameLabel);
        this._timePreLb = this.ResBase.getComponent("timePreLb", GameLabel);
        this._timeLbuse = this.ResBase.getComponent("timeLbuse", GameLabel);
        this._down_Lb = this.ResBase.getComponent("down_Lb", GameLabel);
        this._down_DescLb = this.ResBase.getComponent("down_DescLb", GameLabel);
        this._areaTxt = this.ResBase.getComponent("areaTxt", GameLabel);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);

        this._enterBtn = this.ResBase.getComponent("enterBtn", CommonButtonComponent);
        this._enterBtnLabel = this._enterBtn.node.getChildByName("Label").getComponent(GameLabel);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._lb_registered = this.ResBase.getComponent("lb_registered", GameLabel);

        this.UpEnterBtn();


    }

    protected addEvents(): void {
        this._enterBtn.addListener(BtnEventType.OnTouchEnd, this.enterFun, this);
        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.closeFun, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        BattleModule.Ins.addListener(BattleModuleEventType.ReceiveNewBattle, this._onReceiveNewBattleHandler, this);

        TournamentModule.Ins.addListener(TournamentModuleEventType.UpdateSignUpBtn, this.EnterBtnRep,this);
        
        this._rankBtn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);

        this.clearTimeout();
        this.timeouts = TimeMgr.Ins.callInterval(1, this.update_view.bind(this));
    }

    protected removeEvents(): void {
        this._enterBtn.removeListener(BtnEventType.OnTouchEnd, this.enterFun, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.closeFun, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.ReceiveNewBattle, this._onReceiveNewBattleHandler, this);

        TournamentModule.Ins.removeListener(TournamentModuleEventType.UpdateSignUpBtn, this.EnterBtnRep,this);
        
        this._rankBtn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);

        this.clearTimeout();
    }

    public initRunData(args?: any): void {
        super.initRunData();

        //this._midLb1.string = i18n`最速英雄`;
        this._areaTxt.string = i18n`百人巅峰赛`;
        this._down_Lb.string = i18n`百人巅峰赛`;
        this._down_DescLb.string = i18n`跨服匹配100名玩家进行通关比赛，成就推关王者`;

        this._enterBtnLabel.string = i18n("报名参赛");
        let curStage = TournamentModule.Ins.GetTournamentStage();
        if(curStage == TournamentStageType.endStage){
            this._lb_registered.string = i18n("已结束");
        }else{
            this._lb_registered.string = i18n("已报名");
        }

        this.update_view();
    }

    public update_view(){

        let consts = ConstLO.get("HangUpCompetitionFirstStartTime");
        let value = consts.constValue;
        //标准比赛开始时间
        let Tournamnet_BeginTime = new Date(Number(value) * 1000);
        //console.log("标准比赛开始时间" + Tournamnet_BeginTime.toString());
        //服务器当前时间
        let serverTime = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        //console.log("服务器当前时间" + serverTime.toString());

        if(serverTime < Tournamnet_BeginTime){
            //比赛还没开始，特殊处理
            this._midLb2.string = i18n`尚未开启`;
            this._timePreLb.string = i18n`报名开始倒计时：`;
            this._timeLbuse.string = i18n(this._getTimeFormat((Tournamnet_BeginTime.getTime() - serverTime.getTime()) / 1000));
            this._enterBtn.node.active = false;
            this._lb_registered.node.active = false;
            return;
        }

        let curStage = TournamentModule.Ins.GetTournamentStage();
        let m_stage = TournamentModule.Ins.CurStage;
        if(m_stage == TournamentStageType.waitStage){
            curStage = m_stage;
        }
        switch(curStage){
            case TournamentStageType.signUpStage:
                //报名阶段
                this.stageStr = i18n`报名中`;
                this._timePreLb.string = i18n`剩余报名时间：`;
                let curDate1 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
                let signUpEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.signUp_EndTime);
                this._timeLbuse.string = i18n(this._getTimeFormat((signUpEndTime.getTime() - curDate1.getTime()) / 1000));
                break;
            case TournamentStageType.readyStage:
                this.stageStr = i18n`等待比赛`;
                this._timePreLb.string = i18n`巅峰赛开始倒计时：`;
                let curDate2 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
                let matchBeginTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchBeginTime);
                this._timeLbuse.string = i18n(this._getTimeFormat((matchBeginTime.getTime() - curDate2.getTime()) / 1000));
                break;
            case TournamentStageType.matchStage:
                this.stageStr = i18n`进行中`;
                this._timePreLb.string = i18n`巅峰赛结束倒计时：`;
                let curDate3 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
                let matchEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);
                this._timeLbuse.string = i18n(this._getTimeFormat((matchEndTime.getTime() - curDate3.getTime()) / 1000));
                break;
            case TournamentStageType.endStage:
                this.stageStr = i18n`等待比赛`;
                this._timePreLb.string = i18n`下次比赛报名倒计时：`;
                let curDate4 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
                let nextSignUpTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.nextSignUpTime);
                //console.log("下次报名时间：" + TournamentModule.Ins.getStageTime(TournamentStageTimeType.nextSignUpTime).toString());
                this._timeLbuse.string = i18n(this._getTimeFormat((nextSignUpTime.getTime() - curDate4.getTime()) / 1000));
                break;
            case TournamentStageType.waitStage:
                this.stageStr = i18n`匹配中`;
                this._timePreLb.string = i18n`正在寻找对手`;
                this._timeLbuse.string = "";
                break;
        }
        if(curStage == TournamentStageType.waitStage){
            this.waitStageLabel();
        }else{
            this.updateStageLabel(curStage);
        }
        this.UpEnterBtn();
    }

    private stageStr:string = "";

    /**更新状态文本 */
    public updateStageLabel(curStage: TournamentStageType){
        TournamentModule.Ins.setCurStage(curStage);

        // switch(TournamentModule.Ins.CurStage){
        //     case TournamentStageType.signUpStage:
        //         this._midLb2.node.color = new cc.Color().fromHEX(stageColor.signUpStage);
        //         break;
        //     case TournamentStageType.readyStage:
        //         this._midLb2.node.color = new cc.Color().fromHEX(stageColor.signUpStage);
        //         break;
        //     case TournamentStageType.matchStage:
        //         this._midLb2.node.color = new cc.Color().fromHEX(stageColor.matchStage);
        //         break;
        //     case TournamentStageType.endStage:
        //         this._midLb2.node.color = new cc.Color().fromHEX(stageColor.matchStage);
        //         break;
        // }
        
        this.lableAnim();
    }

    public waitStageLabel(){
        this._midLb2.node.color = new cc.Color().fromHEX(stageColor.waitStage);
        this.lableAnim();
    }

    public lableAnim(){
        let str = this.stageStr;
        let str1 = this.stageStr + ".";
        let str2 = this.stageStr + "..";

        this._midLb2.string = str;
        cc.Tween.stopAllByTarget(this._midLb2);
        cc.tween(this._midLb2)
            .delay(0.3)
            .call(()=>{this._midLb2.string = str1})
            .delay(0.3)
            .call(()=>{this._midLb2.string = str2})
            .delay(0.3)
            .call(()=>{this._midLb2.string = str})
            .union()
            .repeatForever()
            .start()
    }

    public updateView(args: any): void {
        super.updateView(args);  
    }

    /**
	 * 接收到战报
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onReceiveNewBattleHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (!battleVo || battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
			return;
		}

		if (!UIMgr.Ins.isOpenAndShowed(TournamentView)) {
			UIMgr.Ins.open(TournamentView, UILayerType.FullScreen);
		}
	}

    //报名按钮 
    public UpEnterBtn(){
        let signUp = TournamentModule.Ins.SignUpStage;
        this._enterBtn.node.active = !signUp
        this._lb_registered.node.active = signUp;
        let curStage = TournamentModule.Ins.GetTournamentStage();
        if(curStage == TournamentStageType.endStage){
            this._enterBtn.node.active = false;
            this._lb_registered.node.active = true;
            this._lb_registered.string = i18n("已结束");
        }
        else if(curStage == TournamentStageType.readyStage){
            this._enterBtn.node.active = false;
            this._lb_registered.node.active = false;
        }
        else if(curStage == TournamentStageType.matchStage){
            // let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
            // //@ts-ignore
            // if(isFail && isFail.isMatchingFail){
            //     //比赛阶段匹配失败了，无法参加比赛
            //     this._enterBtn.node.active = false;
            //     this._lb_registered.node.active = true;
            //     this._lb_registered.string = i18n("无法参赛");
            // }
            //比赛开始不让报名
            this._enterBtn.node.active = false;
            this._lb_registered.node.active = true;
            this._lb_registered.string = i18n("未报名无法参赛");

        }
        else{
            this._lb_registered.string = i18n("已报名");
        }
    }

    //报名回调刷新
    public EnterBtnRep(isSuss: boolean){
        let curStage = TournamentModule.Ins.GetTournamentStage();
        if(isSuss){
            if(curStage == TournamentStageType.matchStage && TournamentModule.Ins.CurStage == TournamentStageType.waitStage){
                this.clearTimeout2();
                this.timeouts2 = TimeMgr.Ins.callLater(5,()=>{
                    PopMgr.Ins.addMidMsg(i18n`匹配成功`);
                    TournamentModule.Ins.challgeBattle();
                    this.clearTimeout2();
                });
            }else{
                let signUp = TournamentModule.Ins.SignUpStage;
                this._enterBtn.node.active = !signUp
                this._lb_registered.node.active = signUp;
                PopMgr.Ins.addMidMsg(i18n`报名成功`);
            }
        }else{
            if(curStage == TournamentStageType.matchStage && TournamentModule.Ins.CurStage == TournamentStageType.waitStage){
                PopMgr.Ins.addMidMsg(i18n`匹配失败`);
            }else{
                PopMgr.Ins.addMidMsg(i18n`报名失败`);
            }
            TournamentModule.Ins.setCurStage(curStage);
            this._enterBtn.node.active = true;
            this._lb_registered.node.active = false;
        }
        
    }

    private _btnTranslateTouchTime;

    public enterFun(){
        let cur = TimerManager.Ins.getServerTime()
        //判断阶段
        let cur_stage = TournamentModule.Ins.GetTournamentStage();
        switch(cur_stage){
			case TournamentStageType.signUpStage:
                if (cur - this._btnTranslateTouchTime <= 5) {
                    PopMgr.Ins.show(i18n`操作频繁`);
                    return;
                }
                this._btnTranslateTouchTime = cur
                //报名
                TournamentModule.Ins.EnrolRequest();
                break;
			case TournamentStageType.readyStage:
                PopMgr.Ins.show(i18n`比赛准备阶段`);
                break;
			case TournamentStageType.endStage:
                PopMgr.Ins.show(i18n`等待下次比赛`);
				break;
			case TournamentStageType.matchStage:
                if (cur - this._btnTranslateTouchTime <= 5) {
                    PopMgr.Ins.show(i18n`操作频繁`);
                    return;
                }
				TournamentModule.Ins.EnrolRequest();
				break;
		}
        
    }

    public closeFun(){
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close();
    }

    public onBtnHelpTap(){
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HangUpCompetition,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    public clearTimeout(){
        if(this.timeouts){
            TimeMgr.Ins.remove(this.timeouts);
            this.timeouts = 0;
        }
    }

    public clearTimeout2(){
        if(this.timeouts2){
            TimeMgr.Ins.remove(this.timeouts2);
            this.timeouts2 = 0;
        }
    }

    /**
	 * 获取格式化时间字符串
	 * @param leftTime
	 * @returns
	 */
	private _getTimeFormat(leftTime: number) {
		let timeStr = "";
		// 大于24小时 -> xx天xx小时
		// 小于等于24小时 -> xx:xx:xx
		if (leftTime > 86400) {
			timeStr = TimerManager.Ins.getFormatBySecond2(leftTime);
		} else {
			timeStr = TimerManager.Ins.getFormatBySecond1(leftTime);
		}
		return timeStr;
	}

    	/** 打开排行榜*/
	private _onRankBtnTouchEndHandler() {
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "TournamentRank" });
	}
}
