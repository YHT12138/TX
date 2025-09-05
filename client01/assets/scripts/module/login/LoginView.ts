/**
 * @description: 登录界面
 * @author: Zeros
 */
import { AgentConfig } from "../../AgentConfig";
import { PreloadConfigParser } from "../../config/PreloadConfigParser";
import { AgentEventType } from "../../core/agent/AgentEventType";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { LoadingProcessTips, PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { Mathf } from "../../extension/basecore/Mathf";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSequenceFrames } from "../../extension/game/GameSequenceFrames";
import { GameSprite } from "../../extension/game/GameSprite";
import { resource } from "../../extension/resources/ResourceManager";
import { UserCacheVo } from "../../extension/stream/vos/UserCacheVo";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { AnnouncementPanelType } from "../common/view/AnnouncementPanel";
import { GuideModule } from "../guide/GuideModule";
import { SettingModule } from "../setting/SettingModule";
import { LoginMgr } from "./LoginMgr";
import { LoginOptView } from "./LoginOptView";
import { NoticeBoardPanel, NoticeContentType } from "./NoticeBoardPanel";
import { UserProtoPanel } from "./UserProtoPanel";
import { LoginMgrEventType } from "./types/LoginMgrEventType";
import { LoginStageType } from "./types/LoginStageType";

const FakerSpeed: number = 0.35;
const CompleteDelayTime: number = 0.3;
const ToEndTime: number = 0.25;
const FixRate: number = 0.85;

@RefClass
export class LoginView extends BaseView implements ILateUpdate {
	// private _lb_desc: cc.Label;
	private _lb_version: cc.Label;
	private _cur_version_lb: cc.Label;
	private _logo: GameSprite;
	private tipText: cc.Label;
	private percentText: cc.Label;
	private _progressNode: cc.Node;
	private _progressNodeBox: cc.Node;
	private gp_bg: cc.Node;
	private lay: cc.Graphics;
	private gp_opt: cc.Node;
	private rectBg: cc.Node;
	private _bar_bg: GameSprite;
	private _bar_icon: GameSprite;

	private _gp_publish: cc.Node;
	private _btn_16age: CommonButtonComponent;

	private subOptView: LoginOptView;
	private optNode: cc.Node;
	private _bg_use: GameSprite;
	private _tipText2: cc.RichText;
	private _tipText2_1: cc.RichText;
	private _move: cc.Node;
	private _move2: GameSequenceFrames;

	private _initWidth: number = 0;

	private _parsePreConfigSucc = false;
	private _loginOptObjPrefab: cc.Prefab = undefined;
	// 加载id
	private loadLoginOptObjId: number = -1;

	// private descTween: cc.Tween
	public constructor() {
		super();
		this.skinName = `login/prefabs/view/login/loginView`;
		UIMgr.Ins.addCloseExclude(LoginView);
		this.isPlayDefaultCloseSound = false;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._lb_version = this.ResBase.getComponent("lb_version", cc.Label);
		this._cur_version_lb = this.ResBase.getComponent("cur_version_lb", cc.Label);
		this._logo = this.ResBase.getComponent("bg_role", GameSprite);

		this.tipText = this.ResBase.getComponent("tipText", cc.Label);
		this.percentText = this.ResBase.getComponent("percentText", cc.Label);
		this._progressNode = this.ResBase.getNode("bar");
		this._progressNodeBox = this.ResBase.getNode("barBox");
		this._initWidth = this._progressNode.width;
		this.lay = this.ResBase.getComponent("lay", cc.Graphics);
		this._gp_publish = this.ResBase.getNode("gp_publish");
		this._btn_16age = this.ResBase.getComponent("btn_16age", CommonButtonComponent);
		this._bg_use = this.ResBase.getComponent("bg_use", GameSprite);
		this._tipText2 = this.ResBase.getComponent("tipText2", cc.RichText);
		this._tipText2_1 = this.ResBase.getComponent("tipText2_1", cc.RichText);
		this._move = this.ResBase.getNode("move");
		this._move2 = this.ResBase.getComponent("move2", GameSequenceFrames);


		this.gp_bg = this.ResBase.getNode("gp_bg");
		this.gp_opt = this.ResBase.getNode("gp_opt");
		this.rectBg = this.ResBase.getNode("rectBg");
		this._bar_bg = this.ResBase.getComponent("bar_bg", GameSprite);
		this._bar_icon = this.ResBase.getComponent("bar_icon", GameSprite);

		this.stageChanged(LoginMgr.Ins, [LoginMgr.Ins.loginStageType]);
		this.rectBg.active = false;
		this.updateProcessBar(0);

		this.lay.clear();
		this.lay.fillRect(-this.lay.node.width * 0.5, -this.lay.node.height * 0.5, this.lay.node.width, this.lay.node.height);
		this.lay.fill();

		this.startBg();
		this.startBGM();
		SDKMgr.Ins.nodeRecord(ReportType.LoadLoginViewDone);
	}

	public initRunData(args?: any): void {
		super.initRunData();
		this._lb_version.string = "";
		this._cur_version_lb.string = "";

		// let source = SDKMgr.Ins.getPerformConfig(PerformType.LogoImg, undefined);
		// if (source == undefined) {
		// 	source = "login/ui/login/logo/icon_logo_wzlr.png";
		// }
		// this._logo.source = source;

		this._updateAutoLoginState();
		this._updatePublishInfo();



		if (SDKMgr.Ins.getPerformConfig(PerformType.CustomLoginSequence, "")) {
			this._move.active = false
			let data = SDKMgr.Ins.getPerformConfig(PerformType.CustomLoginSequence, "").split("|")
			let inCompletePath = data[0]
			let count = data[1]
			let frameTime = data[2] || 1
			this._move2.frameTime = frameTime
			for (let i = 1; i <= count; i++) {
				this._move2.addSprite(`${inCompletePath}${i}`)
			}
			this._move2.playAt(0)

			let bg_useSource = SDKMgr.Ins.getPerformConfig(PerformType.LoginBg, undefined);
			let bg = this._move2.node.parent.getComponent(GameSprite)
			if (bg_useSource) {
				bg.source = bg_useSource;
			} else {
				bg.source = "";
			}
		} else {
			this._move2.node.active = false

			let bg_useSource = SDKMgr.Ins.getPerformConfig(PerformType.LoginBg, undefined);
			if (bg_useSource) {
				this._bg_use.source = bg_useSource;
				this._bg_use.node.opacity = 255;
				///正常情况下340就是刚刚好居中
				let height = 340 + DeviceUtils.Ins.statusBarHeight / 2;
				this._bg_use.node.y = height;
				this.gp_bg.opacity = 0;
				this._move.opacity = 0;
			} else {
				this._bg_use.node.opacity = 0;
				this.gp_bg.opacity = 255;
				this._move.opacity = 255;
			}
		}

		this._move.active = false;
		this._move2.node.active = false
		
		let fontArgs = SDKMgr.Ins.getPerformConfig(PerformType.LoginFontArgs, undefined);
		if (fontArgs) {
			this._tipText2.node.color = new cc.Color().fromHEX(fontArgs);
			this._tipText2_1.node.color = new cc.Color().fromHEX(fontArgs);
		} else {
			this._tipText2.node.color = new cc.Color().fromHEX("#464646");
			this._tipText2_1.node.color = new cc.Color().fromHEX("#464646");
		}


		let LoginCustomBar = SDKMgr.Ins.getPerformConfig(PerformType.LoginCustomBar, "").split("|");
		//至少有一个
		if (LoginCustomBar && LoginCustomBar.length > 1) {
			this.rectBg.getComponent(GameSprite).source = LoginCustomBar[0] + LoginCustomBar[1]
			this._bar_bg.getComponent(GameSprite).source = LoginCustomBar[0] + LoginCustomBar[2]
			this._bar_icon.getComponent(GameSprite).source = LoginCustomBar[0] + LoginCustomBar[3]
		}

		LoginMgr.Ins.LoadPreloadConifg(this._onParsePreConfigSucc.bind(this));

		//审核服配置 logo隐藏
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this._logo.node.active = false;
		}
	}

	private _updateAutoLoginState(): void {
		let loadingBarInfo = this.ResBase.getNode("loadingBarInfo");
		loadingBarInfo.active = true;

		if (SDKMgr.Ins.getPerformConfig(PerformType.CloseAutoLogin, 0)) {
			this.gp_opt.active = true;

			if (this._loginOptObjPrefab) {
				this.showLoginOptObjView();
			} else {
				this.loadLoginOptObjId = resource.ResourceManager.sInstance.load("login/prefabs/view/login/loginOptObj", cc.Prefab, this.loadOptRes.bind(this));
			}
		} else {
			//自动登录
			let closeGuide = SDKMgr.Ins.getPerformConfig(PerformType.CloseGuide, false);
			GuideModule.Ins.isSkip = closeGuide;
			this.gp_opt.active = false;

			// this.startProgress();
		}
	}

	private _updateVerTip() {
		if (AgentMgr.Ins.loginGameR) {
			let vStr = `[S${AgentMgr.Ins.loginGameR.codeVersion}_${AgentMgr.Ins.loginGameR.configVersion}]`;
			this._cur_version_lb.string = vStr;
		}

		let vStr = `[C${AgentConfig.Ins.jsVer}.${AgentConfig.Ins.packageVer}_R${AgentConfig.Ins.resourceVer}_N${PreloadConfigParser.branch}${PreloadConfigParser.version}]`;
		this._lb_version.string = vStr;
	}

	private loadOptRes(err: Error, prefab: cc.Prefab) {
		if (err) {
			return;
		}
		this._loginOptObjPrefab = prefab;
		resource.ResourceManager.sInstance.cacheAsset(this._loginOptObjPrefab);
		this.showLoginOptObjView();
	}

	private showLoginOptObjView() {
		let loadingBarInfo = this.ResBase.getNode("loadingBarInfo");
		loadingBarInfo.active = false;
		if (!this.subOptView) {
			let node = cc.instantiate(this._loginOptObjPrefab);
			this.gp_opt.addChild(node);
			this.subOptView = new LoginOptView();
			this.subOptView.init(node);
			this.subOptView.sdkErrMsgTmp = this._sdkErrMsgTmp
		}
		this.subOptView.initRunData();
		this.subOptView.show();
	}

	protected addEvents() {
		this._btn_16age.addListener(BtnEventType.OnTouchTap, this._onBtnAgeTap, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.StageChanged, this.stageChanged, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.GetServerListSucceed, this.onLogin, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.LoginGameServerSucceed, this.onEnterGame, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.GetUserInfoSucceed, this.getUserInfoSucceedHandler, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.StartGame, this.onGameStart, this);

		AgentMgr.Ins.addListener(AgentEventType.AgentConfigAllLoadDone, this.AgentConfigAllLoadDoneHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginLoginError, this._onLoginLoginErrorHandler, this);

		LoginMgr.Ins.addListener(LoginMgrEventType.AgreeProtocol, this.onAgreeProtocol, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.unselectedServer, this.onUnselectedServerHandler, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.Maintained, this._onMaintainedHandler, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.ClickedTheLoginView, this._onClickedTheLoginViewHandler, this);

		SDKMgr.Ins.addListener(SDKMgrEvents.SdkLoginFaild, this._onSdkLoginFaildHandler, this);

		this.root.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onClick, this);
	}

	protected removeEvents() {
		this._btn_16age.removeListener(BtnEventType.OnTouchTap, this._onBtnAgeTap, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.StageChanged, this.stageChanged, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.GetServerListSucceed, this.onLogin, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.LoginGameServerSucceed, this.onEnterGame, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.GetUserInfoSucceed, this.getUserInfoSucceedHandler, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.StartGame, this.onGameStart, this);

		AgentMgr.Ins.removeListener(AgentEventType.AgentConfigAllLoadDone, this.AgentConfigAllLoadDoneHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameError, this.connectGameServerErrorHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginLoginError, this._onLoginLoginErrorHandler, this);

		LoginMgr.Ins.removeListener(LoginMgrEventType.AgreeProtocol, this.onAgreeProtocol, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.unselectedServer, this.onUnselectedServerHandler, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.Maintained, this._onMaintainedHandler, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.ClickedTheLoginView, this._onClickedTheLoginViewHandler, this);

		SDKMgr.Ins.removeListener(SDKMgrEvents.SdkLoginFaild, this._onSdkLoginFaildHandler, this);

		this.root.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onClick, this);
	}

	private getUserInfoSucceedHandler() {
		console.log("进入游戏了，强制播放进度条后关闭界面    " + LoginMgr.Ins.loginStageType);
		UpdateMgr.Ins.addLateUpdateHandler(this);
		this._isDone = true;
	}

	private stageChanged(target: LoginMgr, args: [number]) {
		let stageType: number = args[0];

		this.updateProcessTip(stageType);

		if (this.canRestart(LoginMgr.Ins.loginStageType)) {
			console.log("暂停进度条，当前状态    " + LoginMgr.Ins.loginStageType);
			this.stopProgress();
		}
	}

	private onGameStart() {
		this._isDone = true;
	}

	private onLogin() {
		// 打开公告
		CommonModule.Ins.getAnnouncementAndOpen(AnnouncementPanelType.Channel, false, true)
		
		let config = SDKMgr.Ins.getPerformConfig(PerformType.UserProtocol, 0);
		if (config > 0) {
			let cache = UserCacheMgr.Ins.getGlobalData("UserProtocol" + AgentMgr.Ins.account) as UserCacheVo;
			if (cache && cache.data && SDKMgr.Ins.getPerformConfig(PerformType.ForceUserProtocol, 0) == 0) {
				let cur = JSON.parse(cache.data);
				if (cur & (1 << NoticeContentType.UserProto) && cur & (1 << NoticeContentType.PrivacyProto)) {
					this.onAgreeProtocol();
				} else {
					this._openProtocolPanel(config)
				}
			} else {
				this._openProtocolPanel(config)
			}
		} else {
			this.onAgreeProtocol();
		}
	}

	private _openProtocolPanel(config) {
		switch (config) {
			case 1:
				UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.UserProto, autoShowPrivacy: true });
				break
			case 2:
				UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.UserAndPrivacy, autoShowPrivacy: true });
				break
			case 3:
				UIMgr.Ins.open(UserProtoPanel, UILayerType.View);
				break
		}
	}

	/**
	 * 游戏服连接失败
	 * @param target
	 * @param args
	 */
	private connectGameServerErrorHandler(target: AgentMgr, args: any[]) {
		this._updateAutoLoginState();
	}

	/**
	 * login_login失败
	 */
	private _onLoginLoginErrorHandler(target: AgentMgr, args: [{ errorCode: number; errorMsg: string }]) {
		let errorInfo: { errorCode: number; errorMsg: string } = args[0];
		if (errorInfo?.errorCode == 10195 || errorInfo?.errorMsg == "LoginRTimeout") {
			this._updateAutoLoginState();
			console.log("login_login失败，当前状态    " + LoginMgr.Ins.loginStageType);
			this.stopProgress();
		}
	}

	private onAgreeProtocol() {
		if (SDKMgr.Ins.getPerformConfig(PerformType.CloseAutoLogin, 0)) {
		} else {
			//自动链接服务器
			LoginMgr.Ins.doConnectServer();
		}
	}

	/**
	 * 未选中服务器
	 */
	private onUnselectedServerHandler() {
		this.tipText.string = i18n("缺少有效的服务器信息！");
		this._updateAutoLoginState();
		this.stopProgress();
	}

	/**
	 * 正在维护中
	 */
	private _onMaintainedHandler() {
		this.tipText.string = i18n("服务器正在维护中！");
		this._updateAutoLoginState();
		this.stopProgress();
	}

	/**
	 * 点击登录界面进行登录
	 */
	private _onClickedTheLoginViewHandler() {
		// let loadingBarInfo = this.ResBase.getNode("loadingBarInfo");
		// loadingBarInfo.active = true;
		// this.startProgress()
	}

	// TODO 记录sdk登录失败错误信息
	private _sdkErrMsgTmp: string = "";

	/**
	 * TODO sdk登录失败回调
	 * @param target
	 * @param args
	 */
	private _onSdkLoginFaildHandler(target: SDKMgr, args: [string]) {
		let errMsg = args[0];
		this._sdkErrMsgTmp = errMsg ?? "errMsg is none";

		this.tipText.string = this.tipText.string + "\n" + this._sdkErrMsgTmp;
	}

	private onEnterGame() {
		if (SDKMgr.Ins.getPerformConfig(PerformType.CloseAutoLogin, 0)) {
			this.updateProcessTip(LoginStageType.PreLoadGameRes);
			let loadingBarInfo = this.ResBase.getNode("loadingBarInfo");
			loadingBarInfo.active = true;
			this.gp_opt.active = false;

			this.startProgress();
		} else {
			//自动链接服务器
		}
		this._updateVerTip();
	}

	/**
	 * 拉取 checkingConfig成功
	 */
	private AgentConfigAllLoadDoneHandler() {
		this._updateAutoLoginState();
		this._updatePublishInfo();
		this.doLogin();
	}

	private _updatePublishInfo() {
		for (let i = 0; i < 8; i++) {
			let lb = this._gp_publish.children[i].getComponent(cc.Label);
			let info = SDKMgr.Ins.getPerformConfig(PerformType[`publishInfo${i}`], "");
			lb.string = info;
		}
		//之前是28，但是反馈显示不全出版单位，左移一点点
		this._gp_publish.x = 15;
	}

	private _onParsePreConfigSucc(): void {
		if (!this.isInit) {
			return;
		}
		this._parsePreConfigSucc = true;
		this._updateVerTip();
		this.doLogin();
	}

	private _onClick() {
		if (!this.canRestart(LoginMgr.Ins.loginStageType)) {
			return false;
		}

		LoginMgr.Ins.start();
		this._updateVerTip();
		this.startProgress();
	}

	private _progress: number = 0;
	private _completeDelayTime = 0.5;
	private _toEndTime = 0;
	private _toEndProgress = 0.1;
	private _isDone: boolean = false;

	private _toTween: cc.Tween = undefined;

	private updateProcessTip(stage: number) {
		let info = LoadingProcessTips[stage];
		if (info?.tips && this?.tipText?.isValid) {
			this.tipText.string = i18n(info.tips);
		}

		if (stage == LoginStageType.LoadingSdkFaild) {
			this.tipText.string = this.tipText.string + "\n" + this._sdkErrMsgTmp;
		}

		// if (stage == LoginStageType.StartGame) {
		// 	this._isDone = true;
		// }
	}

	private updateProcessBar(num: number) {
		num = Math.min(num, 1);
		this._progressNode.width = num * this._initWidth;
		this._progressNodeBox.x = num * this._initWidth;
		this._progress = num;
		this.percentText.string = `${Math.floor(num * 100)}%`;
	}

	private startBg() {
		if (this._toTween) {
			this._toTween.stop();
			this._toTween = undefined;
		}

		this._toTween = cc
			.tween(this.gp_bg)
			.repeatForever(
				cc
					.tween(this.gp_bg)
					.by(3, { x: -2000 })
					.call(() => {
						this.gp_bg.x = 630;
					})
			)
			.start();
	}

	private stopBg() {
		if (this._toTween) {
			this._toTween.stop();
			this._toTween = undefined;
		}
	}

	/**
	 * @description: 开始进度条动画
	 */
	private startProgress() {
		this._progress = 0;
		this._isDone = false;
		this._completeDelayTime = 0.5;
		this.rectBg.active = true;
		UpdateMgr.Ins.addLateUpdateHandler(this);
		this._progressNode.width = 0;
	}

	/**
	 * @description: 停止进度条动画
	 */
	private stopProgress() {
		UpdateMgr.Ins.removeLateUpdateHandler(this);
	}

	/**
	 * @description: 时间更新
	 * @param {number} deltaTime
	 */
	public onLateUpdate(deltaTime: number): void {
		if (deltaTime <= 0) return;

		if (!this._isDone) {
			let fakerLeftProgress = Mathf.clamp(FixRate - this._progress, 0, 1);
			let speed = Mathf.clamp(deltaTime * (fakerLeftProgress * FakerSpeed), 0, 1);
			this._progress += speed;
			this.updateProcessBar(this._progress);
		} else {
			if (this._progress < 1) {
				this._toEndTime += deltaTime;
				let timeProgress = Mathf.clamp(this._toEndTime / ToEndTime, 0, 1);
				this._progress += cc.easing.circIn(timeProgress) * this._toEndProgress;
				this.updateProcessBar(this._progress);
				return;
			}
			this._progress = 1;
			this.updateProcessBar(this._progress);
			this._completeDelayTime -= deltaTime;
			if (this._completeDelayTime < 0) {
				this.stopProgress();
				this.close(true);
			}
		}
	}

	private doLogin() {
		if (!this._parsePreConfigSucc) return;
		if (!AgentConfig.Ins.loadAgentSucc) return;

		let func = () => {
			if (SDKMgr.Ins.getPerformConfig(PerformType.CloseAutoLogin, 0)) {
				// 登录PHP
				if (!this._tryParseHref()) LoginMgr.Ins.doLogin();
			} else {
				//自动登录
				if (!this._tryParseHref()) LoginMgr.Ins.doLogin();
				this.startProgress();
			}
		};
		if ((<any>window).loadMain) {
			(<any>window).loadMain(func);
		} else {
			func();
		}
	}

	private _tryParseHref() {
		let search = location?.search || "";
		if (search) {
			let t = search.slice(1).split("&");
			let agent: any = {};
			if (t.length > 0) {
				t.forEach((e) => {
					let param = e.split("=", 2);
					let key = param[0];
					let value = param[1];
					agent[key] = value;
				});
				if (agent.agentCode && agent.PtId && agent.account) {
					if (agent.agentCode != AgentConfig.Ins.AGENT_CODE || agent.PtId != AgentConfig.Ins.PtId || agent.account != AgentMgr.Ins.account) {
						//要校验是否相同  不然死循环
						AgentConfig.Ins.updateAgent(agent);
						return true;
					}
				}
			}
		}
		return false;
	}

	private canRestart(type: LoginStageType): boolean {
		switch (type) {
			case LoginStageType.LoadAgentConfigFaild:
			case LoginStageType.LoadLangConfigFaild:
			case LoginStageType.LoadPreLoadConfigFaild:
			case LoginStageType.LoadingSdkFaild:
			case LoginStageType.DoLoginFail:
			case LoginStageType.CollectLoginServerFaild:
			case LoginStageType.CollectLoginSocketFaild:
			case LoginStageType.CollectLoginSocketErr:
			case LoginStageType.CollectLoginTimeout:
			case LoginStageType.CollectGameServerFaild:
			case LoginStageType.CollectGameSocketFaild:
			case LoginStageType.CollectGameSocketErr:
			case LoginStageType.CollectGameTimeout:
			case LoginStageType.PreLoadGameResFaild:
			case LoginStageType.LoadConfigFaild:
			case LoginStageType.GetGameDataSocketFaild:
			case LoginStageType.GetGameDataFaild:
			case LoginStageType.GetGameDataTimeout: {
				return true;
			}
		}
		return false;
	}

	protected onClose(): void {
		this.stopProgress();
		this.stopBg();
		if (this.subOptView) {
			this.subOptView.dispose();
			this.subOptView = undefined;
		}

		UIMgr.Ins.removeCloseExcude(LoginView);
		this._parsePreConfigSucc = false;

		if (this._loginOptObjPrefab) {
			resource.ResourceManager.sInstance.uncacheAsset(this._loginOptObjPrefab);
			this._loginOptObjPrefab = undefined;
		}

		if (this.loadLoginOptObjId > 0) {
			resource.ResourceManager.sInstance.stopLoad(this.loadLoginOptObjId);
		}

		super.onClose();
	}

	private _onBtnAgeTap() {
		UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.Age16 });
	}

	private startBGM() {
		TimeMgr.Ins.callLater(1, () => {
			SettingModule.Ins.bgmVolume = 0.7;
			SettingModule.Ins.voiceVolume = 1;
			SettingModule.Ins.soundVolume = 0.9;
			AudioMgr.Ins.init(ResPathUtils.getBgmPath(""), ResPathUtils.getSoundPath(""), {
				bgmEnabled: SettingModule.Ins.bgmEnable,
				soundEnabled: SettingModule.Ins.soundEnable,
				bgmVolume: SettingModule.Ins.bgmVolume,
				soundVolume: SettingModule.Ins.soundVolume
			});

			AudioMgr.Ins.playBgm("bgm");
		});
	}
}
