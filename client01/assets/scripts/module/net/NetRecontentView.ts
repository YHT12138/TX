/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-13 17:53:15
 * @LastEditors: yf
 * @LastEditTime: 2023-09-27 11:49:59
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { AgentEventType } from "../../core/agent/AgentEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameSpine } from "../../extension/game/GameSpine";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { GameMgr } from "../../core/manager/GameMgr";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { GetLoginGameCommonInfoR_LoginGame_S2C, GetLoginGameCommonInfo_LoginGame_C2S } from "../../proxy/proto/LoginGameProto";
import { ModuleMgr } from "../../extension/module/ModuleMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SocketEventType } from "../../extension/socket/types/SocketEventType";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { CommonModule } from "../common/CommonModule";
import { GuideModule } from "../guide/GuideModule";
import { WalletModule } from "../wallet/WalletModule";
import { PlayerModule } from "../player/PlayerModule";

export type NetRecontentViewVo = {
	// 手动链接
	manualConnect: boolean;
};

@RefClass
export class NetRecontentView extends BasePanel {
	private _cryCount = 0;
	private lb: cc.Label;

	private tipNode: cc.Node;
	private tipSpine: GameSpine;
	private dialogNode: cc.Node;
	private btn_confirm: CommonButtonComponent;

	private _temp = false;
	private timeFunc = undefined;

	private tips = ["·", "··", "···", "····", "·····", "······"];
	private params: NetRecontentViewVo;
	// 拉取多个模块数据重试次数
	private _getLoginGameCommonInfoRetryTime: number = 3;

	constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/net/net_recontect");
		this.isClickMaskerToClose = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.lb = this.ResBase.getComponent("lb", cc.Label);
		this.btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);
		this.tipNode = this.ResBase.getNode("tipNode");
		this.dialogNode = this.ResBase.getNode("dialogNode");
		this.tipSpine = this.ResBase.getComponent("tipSpine", GameSpine);

		this._cryCount = 0;
		this._temp = false;
	}

	//在此处初始化界面数据
	public initRunData(args: NetRecontentViewVo) {
		super.initRunData(args);
		this.params = args;

		if (args?.manualConnect) {
			this.tipNode.active = false;
			this.dialogNode.active = true;
		} else {
			this.tipNode.active = true;
			// this.tipSpine.source = 'login/ui/loading/spine/jiazai_01/jiazai_01'
			// this.tipSpine.play("paobu", true);
			this.dialogNode.active = false;
			// this._temp = false;
		}
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		AgentMgr.Ins.addListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
		this.btn_confirm.addListener(BtnEventType.OnTouchTap, this.restart, this);

		if (this.params?.manualConnect) {
			this.root.active = true;
		} else {
			this.reconnect();
			this.root.active = false;
			this._temp = false;

			this.timeFunc = setTimeout(() => {
				this.root.active = true;
				this.darkAlpha = 0.75;
				this.isClickMaskerToClose = false;
				this.onFocusUpdate();
				this._temp = true;
			}, 5000);
		}
	}

	private reconnect() {
		//准备连接游戏服
		this.lb.string = i18n`断线重连中${this.tips[this._cryCount > 5 ? 5 : this._cryCount]}`;
		AgentMgr.Ins.connectGameServer();
	}

	/**
	 * 登录游戏服成功回调
	 */
	private connectGameServerSuccessHandler() {
		this._getLoginGameCommonInfoRetryTime = 3;

		ModuleMgr.Ins.updateData(false);
		this._fetchMoreGameInfo();
	}

	private _fetchMoreGameInfo() {
		let c2s = new GetLoginGameCommonInfo_LoginGame_C2S();
		LoginGameProxy.Ins.GetLoginGameCommonInfoRequest(c2s, [this._onGetLoginGameCommonInfoHandler.bind(this), "GetLoginGameCommonInfoReconnect"]);
	}

	/**
	 * 拉取多个模块的游戏数据回调
	 * @param s2c
	 */
	private _onGetLoginGameCommonInfoHandler(s2c: GetLoginGameCommonInfoR_LoginGame_S2C) {
		//玩家信息
		PlayerModule.Ins.onRequestPlayerInfo(s2c.playerInfo.info);
		if (s2c.playerInfo.playerVip) {
			PlayerModule.Ins.updateVipInfo(s2c.playerInfo.playerVip);
		}
		for (let i = 0; i < s2c.playerInfo.playerMoney.money.length; i++) {
			WalletModule.Ins.setCurrency(i + 1, s2c.playerInfo.playerMoney.money.get(i));
		}

		//新手
		GuideModule.Ins.updateGuideInfo(s2c.guideInfo);

		CommonModule.Ins.updateModuleData(s2c);

		this._cryCount = 0;
		this._temp = false;
		clearTimeout(this.timeFunc);
		this.timeFunc = undefined;
		this.close();
	}

	private showDialog() {
		this.root.active = true;
		this.darkAlpha = 0.75;
		this.onFocusUpdate();
		this.tipNode.active = false;
		this.dialogNode.active = true;

		AgentMgr.Ins.removeListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
		this._temp = false;
		clearTimeout(this.timeFunc);
		this.timeFunc = undefined;
	}

	private connectGameServerErrorHandler(target: AgentMgr, args: [{ errorCode: number }]) {
		let errorInfo: { errorCode: number } = args[0];

		/**
		 * 不再继续重试的情况：
		 * 10187 被封号了。
		 * 10196 验证失败，服务端session是老的
		 * 10195 游戏服关了
		 */
		if (errorInfo?.errorCode == 10187 || errorInfo?.errorCode == 10196 || errorInfo?.errorCode == 10195) {
			this.showDialog();
			return;
		}

		if (this._cryCount > 0) {
			this.showDialog();
		} else {
			setTimeout(() => {
				this.reconnect();
			}, 1000);
		}

		if (this._temp) {
			this._cryCount++;
		}
	}

	private restart() {
		setTimeout(() => {
			GameMgr.Ins.restart();
			// SDKMgr.Ins.sdk.restart()
			// cc.game.restart();
			// <any>(window).location.reload();
		}, 100);
		this.close();
	}

	/**
	 * 请求超时
	 * @param target
	 * @param args
	 * @returns
	 */
	private onMsgTimeout(target: SocketMgr, args: [[Function, string]]) {
		if (!args || !args[0] || args[0][1] != "GetLoginGameCommonInfoReconnect") {
			return;
		}

		if (this._getLoginGameCommonInfoRetryTime > 0) {
			this._getLoginGameCommonInfoRetryTime--;
			this._fetchMoreGameInfo();
		} else {
			SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
			TimeMgr.Ins.callLater(2, this._fetchMoreGameInfo.bind(this));
		}
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
		this.btn_confirm.removeListener(BtnEventType.OnTouchTap, this.restart, this);
		this._temp = false;
		clearTimeout(this.timeFunc);
		this.timeFunc = undefined;
	}
}
