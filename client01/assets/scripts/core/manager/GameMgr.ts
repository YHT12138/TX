import { Mathf } from "../../extension/basecore/Mathf";
import { ModuleMgr } from "../../extension/module/ModuleMgr";
import { ResourceEventType } from "../../extension/resources/ResourceEventType";
import { resource } from "../../extension/resources/ResourceManager";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SocketEventType } from "../../extension/socket/types/SocketEventType";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonModule } from "../../module/common/CommonModule";
import { CommonModuleEventType } from "../../module/common/types/CommonModuleEventType";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../module/common/view/CommonTipsDialog";
import { CommunityWelfareModule } from "../../module/communityWelfare/CommunityWelfareModule";
import { LoginMgr } from "../../module/login/LoginMgr";
import { MainView } from "../../module/main/MainView";
import { NetRecontentView } from "../../module/net/NetRecontentView";
import { NoticeMgr } from "../../module/notice/NoticeMgr";
import { PlayerModule } from "../../module/player/PlayerModule";
import { PlayerModuleEventType } from "../../module/player/types/PlayerModuleEventType";
import { UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { PingR_LoginGame_S2C } from "../../proxy/proto/LoginGameProto";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { AgentEventType } from "../agent/AgentEventType";
import { AgentMgr } from "../agent/AgentMgr";
import { PerformType } from "../constant/ClientEnum";
import { UserCacheMgr } from "../userCache/UserCacheMgr";
import { SDKMgr } from "../utils/SDKMgr";
import { UnlockMgr, UnlockMgrLockType } from "../utils/UnlockMgr";
import { TimerManager } from "./TimerManager";
import { UIMgr } from "./UIMgr";

const TIME_OUT = 15000;
const TIME_OUT_GUILD = -5; //触发超时阈值
// 加速检测倍率
const CHEAT_RATE = 1.2;
// 加速检测周期，单位：s
const CHEAT_CYCLE = 60;
// 加速检测调用间隔，单位：s
const CHEAT_INTERVAL = 15;

export class GameMgr {
	private static _ins: GameMgr;

	public timeDvalue = 0;
	public timeZoneOffset = 0; //跟东8区时区差多少秒
	public totalTime = 0; //游戏总时间，用心跳累加

	public static Timezone_Name: string = "UTC+8";
	public static Timezone_NumName: string = "+08";
	public static Timezone_Num: number = 8;

	private pingSche = undefined;
	private pingTimeOutSche = undefined;

	private curDay: number;
	private _inGame: boolean = false;

	private _updateTime = 0;
	private _lastUpdateTime = 0;
	private _lastServerTime = 0;
	private _nextCheatTickTime = 0;
	private _nextCheatJudgeTime = 0;
	private _speedCheckEnable = false;

	// 拉取多个模块数据重试次数
	// private _getLoginGameCommonInfoRetryTime: number = 3;

	public constructor() {
		this.curDay = -1;
	}

	public static get Ins(): GameMgr {
		if (this._ins == null) {
			this._ins = new GameMgr();
		}

		return this._ins;
	}
	public static getInstance(): GameMgr {
		if (this._ins == null) {
			this._ins = new GameMgr();
		}
		return this._ins;
	}

	public gameStrat() {
		this._inGame = true;

		PlayerModule.Ins.addListener(PlayerModuleEventType.OnNewDayPush, this._onPassDay, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);

		resource.ResourceManager.sInstance.addListener(ResourceEventType.ResLoadError, this._onError, this)
	}

	public exitGame() {
		this._inGame = false;
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.OnNewDayPush, this._onPassDay, this);
		resource.ResourceManager.sInstance.removeListener(ResourceEventType.ResLoadError, this._onError, this)
	}

	private _clearChectCheckData(): void {
		this._lastServerTime = 0;
		this._lastUpdateTime = 0;
		this._nextCheatTickTime = 0;
		this._nextCheatJudgeTime = 0;
		this._speedCheckEnable = false;
	}

	/**
	 * 登录游戏服成功
	 * @param target
	 * @param args
	 */
	private connectGameServerSuccessHandler(target: AgentMgr, args: any[]) {
		this.startPingSche();
	}

	/**
	 * 游戏服断开
	 * @param target
	 * @param args
	 */
	private connectGameServerErrorHandler(target: AgentMgr, args: any[]) {
		this.stopPingSche();
		if (this._inGame && !UIMgr.Ins.isOpen(NetRecontentView)) {
			UIMgr.Ins.open(NetRecontentView, UILayerType.Post);
		}
	}

	// /**
	//  * 请求超时
	//  * @param target
	//  * @param args
	//  * @returns
	//  */
	// private onMsgTimeout(target: SocketMgr, args: [[Function, string]]) {
	// 	if (!args || !args[0] || args[0][1] != "GetLoginGameCommonInfoByPassDay") {
	// 		return;
	// 	}

	// 	if (this._getLoginGameCommonInfoRetryTime > 0) {
	// 		this._getLoginGameCommonInfoRetryTime--;
	// 		this._fetchMoreGameInfo();
	// 	} else {
	// 		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
	// 		TimeMgr.Ins.callLater(2, this._fetchMoreGameInfo.bind(this));
	// 	}
	// }

	// 时间校正
	// serverTime跟new Date()是一样的，都是UTC（除非本地用了加速），但是serverTime为服务器东八区的时间，所以在服务器看来，是GMT+8
	public updateTimeDValue(serverTime: number, zone?: string) {
		let now = new Date(); //UTC
		let t = Math.ceil(now.getTime() / 1000);
		this.timeDvalue = serverTime - t;

		let timezone = GameMgr.Timezone_Num; //目标时区时间，西4区 // TODO 读取服务器返回
		if (zone) {
			if (zone[0] == "+") {
				timezone = parseInt(zone.substring(1, 3));
				GameMgr.Timezone_Name = "UTC+" + timezone;
			} else {
				timezone = -parseInt(zone.substring(1, 3));
				GameMgr.Timezone_Name = "UTC" + timezone.toString();
			}
			GameMgr.Timezone_Num = timezone;
			GameMgr.Timezone_NumName = zone.substr(0, 3);

			let offset_GMT = now.getTimezoneOffset(); // 本地时间和格林威治的时间差，单位为分钟，负数
			this.timeZoneOffset = (timezone * 60 + offset_GMT) * 60;

			console.log("更新时区", GameMgr.Timezone_Num, GameMgr.Timezone_NumName, this.timeZoneOffset);
		}

		// console.log("更新时间戳", serverTime, t, this.timeDvalue)

		// 加速检测，默认开启
		if (SDKMgr.Ins.getPerformConfig(PerformType.CheckSpeed, 1)) {
			this._speedCheckEnable = true;
		}

		if (!this.pingSche) {
			this.startPingSche();
		}

		//跨天检测
		this.checkPassDay();
	}

	public onUpdate(dt: number): void {
		if (!this._speedCheckEnable) return;

		this._updateTime += dt;
		if (this._updateTime >= this._nextCheatTickTime) {
			this._nextCheatTickTime = this._updateTime + CHEAT_INTERVAL;
			this._checkCheat();
		}
	}

	private _checkCheat(): void {
		let curUpdateTime = this._updateTime;
		let curServerTime = this.serverTime();
		if (this._lastServerTime <= 0) {
			this._lastServerTime = curServerTime;
			this._lastUpdateTime = curUpdateTime;
			this._nextCheatJudgeTime = curUpdateTime + CHEAT_CYCLE;
		}
		// console.log('++检测', this._lastServerTime, curServerTime, this._lastUpdateTime, curUpdateTime, this._nextCheatJudgeTime);
		if (curUpdateTime >= this._nextCheatJudgeTime) {
			let localDiff = curUpdateTime - this._lastUpdateTime;
			let serverDiff = curServerTime - this._lastServerTime;
			// console.log('++判定', this._lastServerTime, curServerTime, serverDiff, this._lastUpdateTime, curUpdateTime, localDiff);
			let rate = CC_DEBUG ? Number.MAX_SAFE_INTEGER : CHEAT_RATE;
			if (localDiff / serverDiff > rate) {
				this.stopPingSche();
				let params: ICommonTipsDialogData = {
					noCancelBtn: true,
					clickCB: (ret) => {
						if (ret && ret.type) {
							SDKMgr.Ins.sdk.exitGame();
						}
					},
					commonTips: i18n`检查到速度异常，已断开连接。`,
					clickBtnClose: true,
				};
				UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
				SocketMgr.Ins.close();
				this._speedCheckEnable = false;
			}
			this._lastUpdateTime = curUpdateTime;
			this._lastServerTime = curServerTime;
			this._nextCheatJudgeTime = curUpdateTime + CHEAT_CYCLE;
		}
	}

	public checkPassDay() {
		// 使用已经校正过的服务器时间（GMT+8）来判断跨天
		let date = new Date(this.serverTime() * 1000);

		if (this.curDay === undefined) {
			this.curDay = date.getHours();
		} else {
			if (this.curDay != date.getHours()) {
				console.log("触发跨天检查");
				console.log("this.curDay ", this.curDay);
				console.log("date.getHours() ", date.getHours());
				this.curDay = date.getHours();
				TimerManager.Ins.checkEntranceTime();
			}
		}
		let timeStr = `${date.getFullYear()}${date.getMonth() + 1}${date.getDate()}`;
		UserCacheMgr.Ins.setDateStr(timeStr);
	}

	private _onPassDay() {
		ModuleMgr.Ins.updateData(true);
		UnlockMgr.Ins.clearCacheByType([
			UnlockType_Common_Enum.ServerOpenDay,
			UnlockType_Common_Enum.LevelAndServerOpenDay,
			UnlockType_Common_Enum.ServerOpenDayAndRoleSectionLevel,
			UnlockType_Common_Enum.LevelAndGuildLevelAndServerOpenDay,
			UnlockType_Common_Enum.ServerOpenDayAndHangUpSection,
		]);
		CommonModule.Ins.updateWaitShowModuleByType([
			UnlockType_Common_Enum.ServerOpenDay,
			UnlockType_Common_Enum.LevelAndServerOpenDay,
			UnlockType_Common_Enum.ServerOpenDayAndRoleSectionLevel,
			UnlockType_Common_Enum.LevelAndGuildLevelAndServerOpenDay,
			UnlockType_Common_Enum.ServerOpenDayAndHangUpSection,
		]);
		UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.ServerOpenDay)
		// this._getLoginGameCommonInfoRetryTime = 3;
		// this._fetchMoreGameInfo();
	}

	// private _fetchMoreGameInfo() {
	// let c2s = new GetLoginGameCommonInfo_LoginGame_C2S();
	// LoginGameProxy.Ins.GetLoginGameCommonInfoRequest(c2s, [this._onGetLoginGameCommonInfoHandler.bind(this), "GetLoginGameCommonInfoByPassDay"]);
	// }

	// /**
	//  * 拉取多个模块的游戏数据回调
	//  * @param s2c
	//  */
	// private _onGetLoginGameCommonInfoHandler(s2c: GetLoginGameCommonInfoR_LoginGame_S2C) {
	// 	//玩家信息
	// 	PlayerModule.Ins.onRequestPlayerInfo(s2c.playerInfo.info);
	// 	if (s2c.playerInfo.playerVip) {
	// 		PlayerModule.Ins.updateVipInfo(s2c.playerInfo.playerVip);
	// 	}
	// 	for (let i = 0; i < s2c.playerInfo.playerMoney.money.length; i++) {
	// 		WalletModule.Ins.setCurrency(i + 1, s2c.playerInfo.playerMoney.money.get(i));
	// 	}

	// 	//新手
	// 	GuideModule.Ins.updateGuideInfo(s2c.guideInfo);

	// 	CommonModule.Ins.updateModuleData(s2c);
	// }

	public stopPingSche() {
		if (this.pingSche != undefined) {
			TimeMgr.Ins.remove(this.pingSche);
			this.pingSche = undefined;
		}



		if (this.pingTimeOutSche != undefined) {
			TimeMgr.Ins.remove(this.pingTimeOutSche);
			this.pingTimeOutSche = undefined;
		}
	}

	private pingTimeoutFunc() {
		// NoticeManager.intervalUpdate(1000)
		TimerManager.Ins.checkEntranceTime();
	}

	// 启动心跳相关计时器
	public startPingSche() {
		if (!this.pingSche) {
			this.pingSche = TimeMgr.Ins.callInterval(TIME_OUT / 1000,
				() => {
					LoginGameProxy.Ins.PingRequest({
						liveState: CommunityWelfareModule.Ins.isSteaming
					}, [
						(ret: PingR_LoginGame_S2C) => {
							this.updateTimeDValue(ret.sysDt || 0);
						},
					]);
					this.totalTime += TIME_OUT;
					// game.AppFacade.getInstance().sendNotification(CN.GAME_HEARTBEAT, { totalTime: this.totalTime });
				}
			);
		}

		if (!this.pingTimeOutSche) {
			TimerManager.Ins.updateEntranceTimeList();
			this.pingTimeOutSche = TimeMgr.Ins.callInterval(1, this.pingTimeoutFunc.bind(this));
		}
	}

	public switchNetChecking(enable: boolean) {
		// if (this.netCheckingPanel && this.netCheckingPanel.isForceStop) return
		// if (enable) {
		//     if (!this.netCheckingPanel) {
		//         this.netCheckingPanel = new game.NetCheckingPanel()
		//         GameRootLayer.gameLayer().maskLayer.addChild(this.netCheckingPanel)
		//     } else {
		//         this.netCheckingPanel.visible = true
		//         this.netCheckingPanel.onResume()
		//     }
		// } else {
		//     if (this.netCheckingPanel) {
		//         this.netCheckingPanel.onPause()
		//         this.netCheckingPanel.visible = false
		//     }
		// }
	}

	/**
	 * @usage
	 *  isServerUTC : true 指获取服务器的UTC=世界统一时=0时区时间（默认值）
	 *  isServerUTC : false 指获取服务器的所在地区的本地时，一般是东八区的时间
	 *
	 * Jun 21, 2019 3:00 PM
	 * @author CHLINXXOO <haolin.chen1991@gmail.com>
	 */
	public serverTime(isServerUTC = true): number {
		let t = Math.ceil(Date.now() / 1000);
		if (isServerUTC) return t + this.timeDvalue;
		else return t + this.timeDvalue + this.timeZoneOffset;
	}

	public changeLocalTime(serverTime: number) {
		return serverTime + this.timeZoneOffset;
	}

	public changeServerTimeToSpecialHour(serverTime: number, hour: number, minute: number = 0, second: number = 0) {
		let temp = serverTime + this.timeZoneOffset

		let date = new Date(temp * 1000)
		date.setHours(hour, minute, second)
		let ret = Math.floor(date.getTime() / 1000) - this.timeZoneOffset
		return ret
	}


	public getOnLineTime() {
		if (AgentMgr.Ins.loginGameR) {
			let loginTime = AgentMgr.Ins.loginGameR.sysDt || 0;
			let serverTime = this.serverTime();
			return serverTime - loginTime;
		} else {
			return 0;
			// throw Error("getOnLineTime 未登录")
		}
	}

	public restart() {
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.BeforeRestart);

		UnlockMgr.Ins.cleanAllCache()

		this._inGame = false;
		this._clearChectCheckData();
		GameMgr.Ins.stopPingSche();
		SocketMgr.Ins.close();

		UIMgr.Ins.closeByLayerType(UILayerType.View, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.FullScreen, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Menu, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Guide, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Story, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Tooltip, true, false);
		// 不要清除 PopView，否则重登时无法正常弹出 pop提示
		// UIMgr.Ins.closeByLayerType(UILayerType.PopTip, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Post, true, false);
		UIMgr.Ins.closeByLayerType(UILayerType.Loading, true, false);

		UIMgr.Ins.closeByLayerType(UILayerType.GM, true, false);

		UIMgr.Ins.close(MainView);
		//这个不能关 不会初始化
		// UIMgr.Ins.closeByLayerType(UILayerType.SideCover);
		UIMgr.Ins.clearInstanceCacheStore();

		ModuleMgr.Ins.exitGame();
		GameMgr.Ins.exitGame();

		UserCacheMgr.Ins.logout(); //本地账号记录清除
		SDKMgr.Ins.sdk?.loginOut();  //sdk登出
		SDKMgr.Ins.clear();
		AgentMgr.Ins.clear();

		NoticeMgr.Ins.clearAllNoticeData();

		LoginMgr.Ins.start();
	}


	private _onError(source: any, args: string[]) {
		SDKMgr.Ins.customReportError(args[0], args[1] || "")
	}



}
