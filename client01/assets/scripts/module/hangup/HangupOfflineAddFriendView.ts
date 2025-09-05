import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { ON_SHOW_DATA_TYPE } from "../../core/constant/ClientEnum";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { BattleBossDescViewVo } from "../battle/vos/BattleBossDescViewVo";
import { PlayerModule } from "../player/PlayerModule";
import { HangUpModule } from "./HangUpModule";
import { HangUpModuleEventType } from "./HangUpModuleEventType";
import { HangupOfflineAddFriendItemData } from "./HangupOfflineAddFriendItem";

@RefClass
export class HangupOfflineAddFriendView extends BasePanel {

	private lb_time!: cc.Label;
	private btn_confirm: GameButton;
	private btn_close: GameButton;
	private list_friend : ListView;

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangupOfflineFriendAddView";
	}
	
	public init(root: cc.Node) {
		super.init(root);
		this.lb_time = this.ResBase.getComponent("lb_time", cc.Label);
		this.btn_confirm = this.ResBase.getComponent("btn_confirm", GameButton);
		this.btn_close = this.ResBase.getComponent("btn_close", GameButton);
		this.list_friend = this.ResBase.getComponent("list_friend", ListView);
	}
	
	private _downSchel = 0;
	private _endTime: number;
	private _startTime: number;

	//在此处初始化界面数据
	public initRunData(args: BattleBossDescViewVo) {
		super.initRunData();
		this.updateInfo();
	}

	private updateInfo(){
		let info = HangUpModule.Ins.hangupInfo;

		let friends : HangupOfflineAddFriendItemData[] =[]

		let time = ConfigMgr.getConstValue("HangUpInviteAssistTime") as number;
		let num = ConfigMgr.getConstValue("HangUpInviteMaxNum") as number;

		for (let i = 0; i < num; i++) {
			if(info.hangUpInviteList && i < info.hangUpInviteList.length){
				let f = info.hangUpInviteList.get(i); 
				let avatar = f.avatar
				let path = ""
				if (!avatar)
					avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]

				if (avatar.indexOf("https://") >= 0) {
					path= avatar;
				} else {
					path = ResPathUtils.getShuzhiPath(avatar);
				}
				friends.push({
					icon: path,
					name: f.name,
					pid: f.playerId,
					time: time,
				})
			}else{
				friends.push({
					name: i18n`第${i+1}位好友`,
					icon: "",
					pid: 0,
					time: time,
				})
			}
		}

		this.list_friend.dataProvider = friends;
		this._endTime = info.hangUpLGDt+info.hangUpLimit;
		

		if(this._downSchel > 0){
			TimeMgr.Ins.remove(this._downSchel);
			this._downSchel = 0;
		}

		this.updateLeftTime();
		let curTime = GameMgr.Ins.serverTime();
		if(this._endTime > curTime){
			this._downSchel = TimeMgr.Ins.callInterval(1, this.updateLeftTime.bind(this));
		}
	}
	
	private updateLeftTime(){
		let curTime = GameMgr.Ins.serverTime();
		let t = this._endTime - curTime
		if(t>0){
			this.lb_time.string = TimerManager.Ins.getFormatBySecond1(t);
		}else{
			this.lb_time.string = TimerManager.Ins.getFormatBySecond1(0);
		}
		
	}


	private onClick(){
		
		SDKMgr.Ins.sdk.share({
            type: ON_SHOW_DATA_TYPE.HangUpBind,
            friendId: PlayerModule.Ins.playerInfo.playerId
        })

		this.close();
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();
		
		HangUpModule.Ins.addListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		this.btn_confirm.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
		HangUpModule.Ins.removeListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		this.btn_confirm.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
		this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);

		if(this._downSchel > 0){
			TimeMgr.Ins.remove(this._downSchel);
			this._downSchel = 0;
		}
	}
}
