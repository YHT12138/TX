import { ListView } from "../../../../component/ui/list/ListView";
import { GameMgr } from "../../../../core/manager/GameMgr";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C, DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView3017EndView } from "../chess/ActView3017EndView";
import { FlyTips } from "../flyMoon/FlyTips";
import { ActView3017Evn } from "./components/ActView3017Evn";

const GOLD_TIMES = 3;
const MAX_LEVEL = 5;


@RefClass
export class ActView3017 extends ActivityBaseView {

	private game: ActView3017Evn;
	private button_start : GameButton;
	private gp_info: cc.Node;
	private LabelScoreH: GameLabel;
	private LabelTime: GameLabel;
	private LabelTimes: GameLabel;
	private gp_mark: cc.Node;
	private _TipsList: ListView;

	private _effect: GameSpine;

	private lb_name: GameLabel;

	// 几种计时器
	_timer       = undefined;

	private allConfig: any;
	private _leftGold: number = 0;
	private _playing: boolean = false;
	private _mark: number = 0;

	constructor() {
		super();
		this.skinName = 'activity/prefabs/views/3017/ActView3017';
	}

	init(root: cc.Node): void {
		super.init(root);

		this.game = this.ResBase.getComponent("evn", ActView3017Evn);

		this.gp_info = this.ResBase.getNode("gp_info");
		this.gp_mark = this.ResBase.getNode("gp_mark");
		this.LabelScoreH     = this.ResBase.getComponent("LabelScoreH", GameLabel);
		this.LabelTime     = this.ResBase.getComponent("LabelTime", GameLabel);
		this.LabelTimes     = this.ResBase.getComponent("LabelTimes", GameLabel);
		this.lb_name     = this.ResBase.getComponent("lb_name", GameLabel);
		this.button_start = this.ResBase.getComponent("BtnStart",    GameButton);
		this._effect = this.ResBase.getComponent("sp_result_effect", GameSpine);
		this._TipsList = this.ResBase.getComponent("TipsList", ListView);
		this._TipsList.setItemComponent(FlyTips);


		for (let i = 0; i < GOLD_TIMES; i++) {
			let c = this.gp_mark.children[i];
			if(!c){
				c = cc.instantiate(this.gp_mark.children[0])
				this.gp_mark.addChild(c);
			}
		}
	}

	
	
	addEvents() {
		super.addEvents();
		
		// this.button_touch.addListener(BtnEventType.OnTouchStart, this.onTouch, this);
		this.button_start.addListener(BtnEventType.OnTouchTap,   this.onStart, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
	}

	removeEvents() {
		super.removeEvents();
		this.clearTimer();

		// this.button_touch.removeListener(BtnEventType.OnTouchStart, this.onTouch, this);
		this.button_start.removeListener(BtnEventType.OnTouchTap,   this.onStart, this);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
	}

	updateView(params?: any) {
        super.updateView(params);

		let info = this.info;
		let data = this.data;
		if (!info || !data) return;

		this.allConfig = JSON.parse(info.content);

		if (params && params.activityCode) {
			//新游戏
			this._playing = false;
        }

		// console.log("Activity3017")
		// console.log(info);
		// console.log(data);
		// console.log(this.allConfig);

		if(!this._playing){
			this.gp_info.active = true;
			this.lb_name.node.opacity = 0;
			this.gp_mark.parent.opacity = 0;
			this.game.outGame();
			this.updateInfo();
		}else{
			this.playGame();
		}
	}

	private updateInfo(){
		this.LabelScoreH.string = this.data.hGrade;

		//说明
		this._TipsList.dataProvider = this.allConfig[3][0];

		//剩余次数
		let num = this.data.times;
		this.LabelTimes.string = i18n`剩余次数:${num}次`;

		//倒计时
		if (this._timer) {
			clearInterval(this._timer)
			this._timer = 0
		}

		let leftTime = this.info.endDt - TimerManager.Ins.getServerTime();
		this.LabelTime.string = TimerManager.Ins.getFormatBySecond3(leftTime)
		this._timer = setInterval(() => {
			leftTime--;
			this.LabelTime.string = TimerManager.Ins.getFormatBySecond3(leftTime)
		}, 1000)
	}


	private finish(ret: boolean){

		if(ret){
			this._effect.source = "activity/ui/3017/spine/ui/ui_shijiebei_sl"
			this._effect.play("ui_shijiebei_sl", false, true)
			this._mark ++;
		}else{
			this._effect.source = "activity/ui/3017/spine/ui/ui_shijiebei_sb"
			this._effect.play("ui_shijiebei_sb", false, true)
			this._leftGold--;
		}

		if(this._leftGold <= 0 || this._mark >= MAX_LEVEL){
			//次数不够了
			//继续挑战
			setTimeout(()=>{
				this._playing = false;

				let a: DoCommonOperation_Activity_C2S = {
					code: this.code,
					jsonArgs: JSON.stringify({ grade: this._mark})
				}
				ActivityModule.Ins.doCommonOperation(a);
			}, 1000)
		}else{
			//继续挑战
			setTimeout(()=>{
				this.playGame();
			}, 1000)
		}
	}


	private playGame(){
		//获取关卡
		let startDt =  GameMgr.Ins.changeLocalTime(this.info.startDt);
		let zeroDt1 = new Date(startDt * 1000);
		zeroDt1.setHours(0,0,0);
		let zeroDt2 = new Date(GameMgr.Ins.serverTime(false)* 1000)
		zeroDt2.setHours(0,0,0);
		let passDay = Math.floor((zeroDt2.getTime() - zeroDt1.getTime())/ 86400000);
		passDay = passDay % 7;
		
		//刷新求数
		for (let i = 0; i < GOLD_TIMES; i++) {
			let c = this.gp_mark.children[i];
			let sprtie = c.children[0].getComponent(GameSprite);
			sprtie.source = `activity/ui/3017/auto/${i < this._leftGold ? "sjb_icon_zuqiu" : "sjb_icon_cha"}`
		}

		let level = this._mark +  passDay * MAX_LEVEL + 1;
		// let level = 31;
		this.lb_name.string = i18n`第${this._mark + 1}关（共${MAX_LEVEL}关）`

		if(level > this.allConfig[0]){
			//满级
			level = this.allConfig[0];
		}
		this.game.startGame( this.allConfig[3][1][level-1], this.finish.bind(this));
	}

	private onStart(){

		let num = this.data.times;
		if (num < 1) {
			PopMgr.Ins.show(i18n("次数不足"));
			return;
		}

		this.gp_info.active = false;
		this.lb_name.node.opacity = 255;
		this.gp_mark.parent.opacity = 255;
		this._playing = true;
		this._leftGold = GOLD_TIMES;
		this._mark = 0;

		this.playGame();
	}

	public onDataUpdate(source: any, args: any[]) {
        let code = args && args[0];
        if (!code || code != this.code) return;
		
		this.updateView();
	
	}

	public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,
			unit:i18n("关"),
            num: this._mark
        }
		UIMgr.Ins.open(ActView3017EndView, UILayerType.View, a)
    }

	protected onClose() {
		this.clearTimer();
		super.onClose();
	}


	// 清除所有计时器  关闭界面 使用
	private clearTimer() {
		if (this._timer) {
            clearInterval(this._timer)
            this._timer = 0
        }
    }
}

