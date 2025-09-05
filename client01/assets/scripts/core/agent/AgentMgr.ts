import { AgentEventType } from "./AgentEventType";
import { Listener } from "../../extension/eventListener/Listener";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { SettingModule } from "../../module/setting/SettingModule";
import { SocketStatusType } from "../../extension/socket/types/SocketStatusType";
import { ServerStateType } from "./ServerStateType";
import { PopMgr } from "../popMessage/PopMgr";
import { AgentConfig, HostType } from "../../AgentConfig";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SocketEventType } from "../../extension/socket/types/SocketEventType";
import { ProxyErrorParser } from "../net/ProxyErrorParser";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { GameHttp } from "../http/GameHttp";
import { LoginR_Login_S2C, Login_Login_C2S } from "../../proxy/proto/LoginProto";
import { LoginGameR_LoginGame_S2C, LoginGame_LoginGame_C2S } from "../../proxy/proto/LoginGameProto";
import { ProxyLauncher } from "../../proxy/ProxyLauncher";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { LoginProxy } from "../../proxy/proxy/LoginProxy";
import { GameMgr } from "../manager/GameMgr";
import { ErrorCodeLO } from "../../config/ErrorCodeLO";
import { UIMgr } from "../manager/UIMgr";
import { NetRecontentView } from "../../module/net/NetRecontentView";
import { SDKMgr } from "../utils/SDKMgr";
import { SDKMgrEvents } from "../utils/SDKMgrEvents";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameHttpMethodType } from "../http/GameHttpMethodType";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { ReportType } from "../utils/enum/ReportTypeEnum";
import { LoginMgr } from "../../module/login/LoginMgr";
import { LoginStageType } from "../../module/login/types/LoginStageType";
import { TimerManager } from "../manager/TimerManager";
import { NativeCaller } from "../../extension/native/NativeCaller";
import { CLIENT_TYPE, PerformType } from "../constant/ClientEnum";
import { EncodeUtils } from "../utils/EncodeUtils";



/**
 *
 *
 * @export
 * @class AgentMgr
 * @extends {Listener<AgentEventType, AgentMgr>}
 */
@RefClass
export class AgentMgr extends Listener<AgentEventType, AgentMgr> {
	private static _Ins: AgentMgr;
	public static get Ins(): AgentMgr {
		if (this._Ins == null) {
			this._Ins = new AgentMgr();
		}

		return this._Ins;
	}

	private static readonly entryUrlKey = "EntryUrl";
	private static readonly actionKey = "action";
	private static readonly platformKey = "platform";
	private static readonly osCodeKey = "os_code";
	private static readonly usernameKey = "username";
	private static readonly passwordKey = "password";
	private static readonly nicknameKey = "nickname";
	private static readonly gameUinKey = "game_uin";
	public static readonly tokenKey = "token";
	private static readonly serVerKey = "serVer";
	private static readonly subPlatformKey = "subPlatform";
	private static readonly extKey = "ext";
	public static readonly ptIdKey = "pt_id";
	public static readonly signKey = "sign";
	public static readonly channelTypeKey = "channelType";
	public static readonly skipSdkKey = "skipSdk";

	public static readonly cch_id = "cch_id";
	public static readonly app_id = "app_id";
	public static readonly package_id = "package_id";

	private _loginKey = "507310f58a0ac8e3d8ad8f60c8b85b46";

	private _isInternal: boolean = true;

	private _serverName: string = "";
	// 选中的服务器的状态
	private _serverState!: ServerStateType;
	// private m_ServerAddress: string;
	// 在php登录那里拿到的 token，用于登录登录服
	private _tokenFromPhp: string = "";
	// 临时记录注册时的账号
	private tryRegisterAccount: string = "";
	// 临时记录登录时的账号
	public tryLoginAccount: string = "";
	// 账号
	private _account: string = "";
	// 本次登录的会话密钥
	private _session_key: string = "";
	// 平台账号
	private _uuid: string = "";
	// 登录时间
	public loginTime: number = 0;

	// 渠道号
	private _platform: string = "";
	//
	// private _serVer: string = "";
	// 本项目名称
	private _project: string = "";
	// 字渠道号
	private _subPlatform: string = "";
	// 当前设备系统
	private _osCode: string = "";
	// 玩家昵称
	private _nickname: string = "";

	//sdk登陆参数
	private _cch_id: string = "";
	private _app_id: string = "";
	private _package_id: string = "";


	// php登录时需要用到的 sdk的 Token，暂时置空
	private _sdkToken: string = "";
	// 服务器列表数据
	private _allServerData: { name: string; index: number; list: IServerData[]; allNum: number }[] = [];
	public recommendServer: IServerData[] = [];

	// 服务器开服时间
	private _serverOpenInfo = {
		openTime: 0,
	}
	get serverOpenInfo() {
		return {
			openTime: this._serverOpenInfo.openTime,
		}
	}
	//近期登录账号
	private _recentServerData: IServerData[] = [];
	public cleanRecentServerData() {
		this._recentServerData.length = 0
	}
	//登录需要的额外数据
	private _loginExtData: any = {};
	get loginExtData() {
		return this._loginExtData;
	}
	// 当前选中的服务器数据
	private _selectServer?: IServerData;
	// 登陆状态
	private _loginStatus!: SocketStatusType;
	// 登录服角色数据
	private _loginR?: LoginR_Login_S2C;
	// 游戏服角色数据
	private _loginGameR?: LoginR_Login_S2C;

	private _connectSockectTryTimes: number = 3;

	public newRole = false;
	//是否合服过
	public isMerged: boolean = false;

	/**
	 * @description: 服务器名
	 */
	public get serverName(): string {
		return AgentMgr.Ins.selectServer?.s_name || "";
	}

	/**
	 * @description: 服务器状态
	 */
	public get serverState(): ServerStateType {
		if (this._selectServer) {
			this._serverState = this._selectServer.s_healthStatus;
		}
		return this._serverState;
	}

	public get loginKey(): string {
		return this._loginKey + this._project;
	}

	public get serVer(): string {
		return this._serVer;
	}

	private aaa = "100";
	public get _serVer() {
		return this.aaa;
	}

	public set _serVer(_serVer) {
		this.aaa = _serVer;
	}

	public set project(v: string) {
		this._project = v;
	}

	public get app_id(): string {
		return this._app_id
	}

	public get cch_id(): string {
		return this._cch_id
	}

	public get package_id(): string {
		return this._package_id
	}

	public get sdkToken(): string {
		return this._sdkToken;
	}

	/**
	 * @description: 签名
	 */
	public get tokenFromPhp(): string {
		return this._tokenFromPhp;
	}

	/**
	 * @description: 是否启用内置的注册处理（只有在内部测试才会启用）
	 */
	public get isInternal(): boolean {
		return this._isInternal;
	}

	/**
	 * @description: 当前登录的帐号，只有在登录成功后才有值
	 */
	public get account(): string {
		return this._account;
	}

	/**
	 * @description: 本次登录的会话密钥
	 */
	public get session_key(): string {
		return this._session_key;
	}
	public set session_key(v: string) {
		this._session_key = v;
	}
	/**
	 * 当前设备系统
	 * Windows = 1 桌面平台
	 * Mac = 2 桌面平台
	 * Linux = 3 桌面平台
	 * IOS = 4 手机平台
	 * android = 5 手机平台
	 */
	public get osCode(): string {
		return this._osCode;
	}

	/**
	 * 渠道号
	 */
	public get platform(): string {
		return this._platform;
	}

	public get subPlatform(): string {
		return this._subPlatform;
	}

	/**
	 * 选中的服
	 */
	public get selectServer() {
		return this._selectServer;
	}

	public set selectServer(serverData: IServerData) {
		this._selectServer = serverData;
		this.dispatchEvent(AgentEventType.SelectServerChanged, serverData);
	}

	/**
	 * 登陆状态
	 */
	public get loginStatus() {
		return this._loginStatus;
	}
	public set loginStatus(loginStatus: SocketStatusType) {
		this._loginStatus = loginStatus;
	}

	/**
	 * 所有区服信息
	 */
	public get allServerData() {
		return this._allServerData;
	}

	/**
	 * 登录服角色数据
	 */
	public get loginR(): LoginR_Login_S2C {
		return this._loginR;
	}
	public set loginR(loginR: LoginR_Login_S2C) {
		console.log("玩家数据", loginR);
		this._loginR = loginR;
	}

	/**
	 * 游戏服角色数据
	 */
	public get loginGameR(): LoginGameR_LoginGame_S2C {
		return this._loginGameR;
	}
	public set loginGameR(loginGameR: LoginGameR_LoginGame_S2C) {
		this._loginGameR = loginGameR;
	}

	/**
	 * @description: 给jerry用的
	 */
	public get channelType() {
		if (DeviceUtils.Ins.IsXyx) {
			return 1;
		} else if (DeviceUtils.Ins.IsMobile) {
			return 2;
		} else {
			//默认h5
			return 3;
		}
	}

	/**
	 * @description: 初始化代理信息
	 * @param rootUrl 入口的完整url
	 * @param context 请求返回的服务器信息
	 * @return 初始化成功返回true，否则false
	 */
	public init(): boolean {
		this._platform = AgentConfig.Ins.AGENT_CODE;
		this._serVer = "100";
		this._project = this._project || "";
		this._subPlatform = AgentConfig.Ins.SubPlatform;
		this._osCode = SDKMgr.Ins.sdk.getOsCode() + "";
		this._nickname = "";
		this._sdkToken = "";
		this._package_id = "";
		this._app_id = "";
		this._cch_id = "";

		SDKMgr.Ins.addListener(SDKMgrEvents.LoginCB, this.sdkLoginCallback, this);
		SDKMgr.Ins.addListener(SDKMgrEvents.LogoutCB, this.sdkLogoutCallback, this);
		SDKMgr.Ins.addListener(SDKMgrEvents.CB_GuideComments, this.sdkCBCommentHandler, this);
		return false;
	}

	/**
	 * @description: 获取服务器列表
	 */
	public getServerList() {
		if (this._account == "") {
			PopMgr.Ins.show(i18n("无法获取服务器列表，需要先登录"));
			return;
		}

		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "get_AllServerList");
		argsDic.add(AgentMgr.usernameKey, this._account);
		argsDic.add(AgentMgr.serVerKey, this._serVer);
		argsDic.add(AgentMgr.osCodeKey, this._osCode);
		argsDic.add(AgentMgr.platformKey, this._platform);
		argsDic.add(AgentMgr.subPlatformKey, this._subPlatform);
		if (AgentConfig.Ins.agent.skipSdk) argsDic.add(AgentMgr.skipSdkKey, AgentConfig.Ins.agent.skipSdk);

		GameHttp.get(HostType.GetServer, argsDic, this.getServerListHandler.bind(this));
	}

	private _tryConnectNewestServerTimes = 0
	get tryConnectNewestServerTimes() {
		return this._tryConnectNewestServerTimes
	}
	/**
	 * @description: 获取服务器列表返回
	 * @param context
	 * @param args
	 */
	private getServerListHandler(err: Error, context: string, args?: any[]) {
		if (context != null) {
			let serverData: IServerData[] = JSON.parse(context) as IServerData[];
			if (serverData.length <= 0) {
				//获取服务器列表失败
				this.dispatchEvent(AgentEventType.GetServerListFaild);
				return;
			}

			// 解析服务器列表
			let data: { [key: string]: { index: number; list: IServerData[]; allNum?: number } } = {};
			let hasMyRecent = false;
			let index = 0;
			let myRecent: { index: number; list: IServerData[]; allNum?: number } = { index: index++, list: [] };
			let recommend: { index: number; list: IServerData[]; allNum?: number } = { index: -1, list: [] };
			data["我的区服"] = myRecent;
			data["推荐区服"] = recommend;
			this.recommendServer = recommend.list
			if (Array.isArray(serverData)) {
				serverData.forEach((serverInfo) => {
					if (!data[serverInfo.list_name]) {
						data[serverInfo.list_name] = { index: index++, list: [], allNum: Number(serverInfo.s_Allnum) };
					}
					serverInfo.area = serverInfo.area;
					data[serverInfo.list_name].list.push(serverInfo);
					if (serverInfo.playerList) {
						if (!hasMyRecent) hasMyRecent = true;
						myRecent.list.push(serverInfo);
					}
					// 新服都加到推荐列表
					if (serverInfo.s_healthStatus === 3) {
						recommend.list.push(serverInfo);
					}
					console.log("区服信息");
				});
			}
			recommend.index = index++;

			// 先清空，后push
			this._allServerData.splice(0);
			for (let name in data) {
				let item = data[name];
				this._allServerData.push({ name: name, index: item.index, list: item.list, allNum: item.allNum || 0 });
			}
			this._allServerData.sort((a, b) => {
				if (a.index == 0 || b.index == 0) {
					return a.index == 0 ? -1 : 1;
				} else {
					return b.index - a.index;
				}
			});

			if (!this._recentServerData) this._recentServerData = [];
			if (this._recentServerData.length > 0) {
				this.selectServer = this._recentServerData[0];
			} else {
				// 自动选服
				if (!hasMyRecent) {
					this.selectServer = recommend.list[0];
				} else {
					this.selectServer = myRecent.list[0];
				}
			}
			this.dispatchEvent(AgentEventType.GetAllServerListSuccess);
			this._serverOpenInfo.openTime = 0
			LoginMgr.Ins.loginStageType = LoginStageType.DoLoginSucc;
		}
	}

	/**
	 * 获取玩家服务器信息
	 */
	public getPlayerServer() {
		if (this._account == "") {
			PopMgr.Ins.show(i18n("无法获取服务器列表，需要先登录"));
			return;
		}

		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "get_player_server");
		argsDic.add("username", this._account);
		GameHttp.get(HostType.GetServer, argsDic, this.getPlayerServerHandle.bind(this));
	}

	private getPlayerServerHandle(err: Error, context: string, args?: any[]) {
		this._recentServerData = [];
		let data = JSON.parse(context);
		this._recentServerData = data["svrListT"] as IServerData[];
		if (this._recentServerData && this._recentServerData.length > 0) {
			this.selectServer = this._recentServerData[0];
		}
		this.dispatchEvent(AgentEventType.GetLastLoginAccountInfoSuccess, this._recentServerData);
	}

	/**
	 * @description: 注册
	 * @param account 帐号
	 */
	public register(account: string) {
		this.tryRegisterAccount = account;
		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "register");
		argsDic.add(AgentMgr.passwordKey, account);
		argsDic.add(AgentMgr.usernameKey, account);
		argsDic.add(AgentMgr.serVerKey, this._serVer);
		argsDic.add(AgentMgr.osCodeKey, this._osCode);
		argsDic.add(AgentMgr.platformKey, this._platform);
		argsDic.add(AgentMgr.subPlatformKey, this._subPlatform);
		argsDic.add("time", Date.now().toString());
		HttpMgr.Ins.get(AgentConfig.Ins.getHost(HostType.Register), this.registerHandler.bind(this), argsDic);
	}

	/**
	 * @description: 注册消息的回调
	 * @param context
	 * @param context
	 */
	private registerHandler(err: Error, context: string, args?: any[]) {
		if (context != null) {
			let data = JSON.parse(context);
			if (data.success > 0) {
				//注册失败
				this.dispatchEvent(AgentEventType.RegisterFaild, this.tryRegisterAccount, data.msg);
				return;
			}
			this._selectServer = undefined;
			SettingModule.Ins.addAccountRecord(this.tryRegisterAccount);
			this.dispatchEvent(AgentEventType.RegisterSuccess, this.tryRegisterAccount);
		}
	}

	private _loginPhpTryTimes: number = 3;

	/**
	 * @description: 登录
	 * @param account
	 */
	public login(account: string) {
		// 最小资源版本号，小于该值则终止登录
		let RSVNVerLimit = SDKMgr.Ins.getPerformConfig(PerformType.RSVNVerLimit, 0)
		if (RSVNVerLimit && AgentConfig.Ins.packageVer < RSVNVerLimit) {
			return;
		}

		SDKMgr.Ins.nodeRecord(ReportType.RequirePhpLogin);

		this._loginPhpTryTimes = 3;
		this.doLogin(account);
	}

	private doLogin(account: string) {
		LoginMgr.Ins.loginStageType = LoginStageType.StartLogin;

		//准备连接PHP
		this.tryLoginAccount = account;
		let argsDic = new Dictionary<string, string>();
		argsDic.add(AgentMgr.actionKey, "login");
		argsDic.add(AgentMgr.usernameKey, account);
		argsDic.add(AgentMgr.passwordKey, account);
		argsDic.add(AgentMgr.gameUinKey, account);
		argsDic.add(AgentMgr.tokenKey, this._sdkToken);

		if (this._cch_id != "") {
			argsDic.add(AgentMgr.cch_id, this._cch_id);
		}

		if (this._app_id != "") {
			argsDic.add(AgentMgr.app_id, this._app_id);
		}

		if (AgentConfig.Ins.PtId) argsDic.add(AgentMgr.ptIdKey, AgentConfig.Ins.PtId);

		argsDic.add(AgentMgr.channelTypeKey, (AgentConfig.Ins.loginChannelType || this.channelType) + "");
		argsDic.add(AgentMgr.osCodeKey, this._osCode);
		argsDic.add(AgentMgr.platformKey, this._platform);
		argsDic.add(AgentMgr.subPlatformKey, this._subPlatform);
		argsDic.add(AgentMgr.extKey, JSON.stringify(this._loginExtData));
		if (AgentConfig.Ins.agent.skipSdk) argsDic.add(AgentMgr.skipSdkKey, AgentConfig.Ins.agent.skipSdk);
		argsDic.add(AgentMgr.signKey, GameHttp.calSign(argsDic, GameHttpMethodType.Get));

		//HttpMgr.Ins.get(AgentConfig.Ins.getHost(HostType.Login), this.loginHandler.bind(this), argsDic);
		GameHttp.get(HostType.Login, argsDic, this.loginHandler.bind(this));
	}

	/**
	 * @description: 登录Php回调
	 * @param context
	 * @param args
	 */
	private loginHandler(err: Error, context: string, args?: any[]) {
		if (context != null) {
			let data = JSON.parse(context);
			console.log("登录回调", data);
			if (data.success !== 0) {
				//登录失败
				if (this._loginPhpTryTimes > 0) {
					this._loginPhpTryTimes--;
					console.log("登录php失败，再次请求登录");
					this.doLogin(this.tryLoginAccount);
				} else {
					LoginMgr.Ins.loginStageType = LoginStageType.DoLoginFail;
					this.dispatchEvent(AgentEventType.LoginPhpFaild, data.msg || "", this.tryLoginAccount);
					SDKMgr.Ins.nodeRecord(ReportType.PhpLoginFail);
				}
				return;
			}
			//已经从PHP登录
			this.loginStatus = SocketStatusType.PHP_LOGIN_SUCCESS;

			if (data.game_uin) this._account = data.game_uin + "";
			else this._account = this.tryLoginAccount + "";

			this._tokenFromPhp = data.token;
			this.session_key = data.session_key || "";
			SettingModule.Ins.addAccountRecord(this._account);

			if (data["svrListT"] && data["svrListT"].length > 0) {
				// 选服
				this._recentServerData = [];
				this._recentServerData = data["svrListT"] as IServerData[];
				this.selectServer = this._recentServerData[0];

				LoginMgr.Ins.loginStageType = LoginStageType.DoLoginSucc;
				this.dispatchEvent(AgentEventType.LoginPhpSuccess, this._account);
			} else if (data["svrListT"] && data["svrListT"]["time"]) {
				LoginMgr.Ins.loginStageType = LoginStageType.WaitServerOpen;
				this.dispatchEvent(AgentEventType.WaitServerOpen);
				this._serverOpenInfo.openTime = data["svrListT"]["time"]
			} else {
				PopMgr.Ins.show(`后台数据错误`)
				LoginMgr.Ins.loginStageType = LoginStageType.DoLoginFail;
			}
		} else {
			if (this._loginPhpTryTimes > 0) {
				this._loginPhpTryTimes--;
				console.log("登录php失败，再次请求登录");
				this.doLogin(this.tryLoginAccount);
			} else {
				LoginMgr.Ins.loginStageType = LoginStageType.DoLoginFail;
				this.dispatchEvent(AgentEventType.LoginPhpFaild, i18n("php登录失败"), this.tryLoginAccount);
				SDKMgr.Ins.nodeRecord(ReportType.PhpLoginFail);
			}
		}
	}

	/**
	 * @description: 获取最后一个次登录的帐号信息
	 */
	public getLastLoginAccount(): string {
		if (SettingModule.Ins.userStore && SettingModule.Ins.userStore.length > 0) {
			return SettingModule.Ins.userStore.get(0);
		}
		return "";
	}

	/**
	 * @description: 连接登录服
	 */
	public connectLoginServer() {
		// console.log("当前状态", this._loginStatus)
		console.log("connectLoginServer " + this._loginStatus)

		LoginMgr.Ins.loginStageType = LoginStageType.CollectLoginServer;
		this._connectSockectTryTimes = 3;
		this._connectLoginServer();
	}
	private _connectLoginServer(): void {
		SocketMgr.Ins.close();

		SDKMgr.Ins.nodeRecord(ReportType.RequireConnectLoginServer);
		let protocolPrefix = HttpMgr.Ins.isHttps ? "wss://" : "ws://";
		let serverAddress = protocolPrefix + this.selectServer.s_ip + ":" + this.selectServer.sPort;
		SocketMgr.Ins.init(serverAddress, ProxyLauncher, ProxyErrorParser);
		SocketMgr.Ins.clearListeners();
		SocketMgr.Ins.addListener(SocketEventType.Connected, this.socketConnectLoginHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.ConnectFail, this.socketConnectLoginFailHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.Close, this.socketConnectLoginErrorHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.MsgTimeout, this._onLoginRequestTimeoutHandler, this);
		//链接服务器
		SocketMgr.Ins.connect();
	}

	private socketConnectLoginHandler() {
		this._connectSockectTryTimes = 3;
		SDKMgr.Ins.nodeRecord(ReportType.ConnectLoginServerSucc);
		console.log("登陆服Socket连接成功");
		this.loginLoginServer();
	}

	private loginLoginServer() {
		if (!AgentMgr.Ins.account && !AgentMgr.Ins.tokenFromPhp) {
			console.error("account error")
		}
		let loginC2S = new Login_Login_C2S();

		loginC2S.username = AgentMgr.Ins.account;
		loginC2S.token = AgentMgr.Ins.tokenFromPhp;

		loginC2S.osCode = +AgentMgr.Ins.osCode;
		loginC2S.platform = AgentMgr.Ins.platform;
		loginC2S.clientPasswd = "o~p%e#r";
		loginC2S.codeVersion = "1.0.0.0";
		loginC2S.deviceId = "";
		loginC2S.serverId = +AgentMgr.Ins.selectServer.area;
		loginC2S.unitServerId = AgentMgr.Ins.selectServer.s_id;
		loginC2S.userAgent = JSON.stringify({ userAgent: "test" });
		loginC2S.subPlatform = AgentMgr.Ins.subPlatform;
		loginC2S.recommendId = 0;
		loginC2S.recommendPlatform = "";
		loginC2S.ext = JSON.parse(this._loginExtData);

		LoginProxy.Ins.LoginRequest(loginC2S, [this.loginServerSuccessHandler.bind(this), "LoginRequestTimeout"]);
	}

	/**
	 * 登录登录服成功
	 */
	private loginServerSuccessHandler(res: LoginR_Login_S2C) {
		if (res.err > 0) {
			console.log("登录登录服异常", res);
			this._loginStatus = SocketStatusType.Error;
			SocketMgr.Ins.close();
			LoginMgr.Ins.loginStageType = LoginStageType.CollectLoginServerFaild;
			this.dispatchEvent(AgentEventType.LoginLoginError, { errorCode: res.err });

			if (res.err == 10462) {
				this.cleanRecentServerData()
				PopMgr.Ins.show(`尝试连接最新服务器`)
				this._tryConnectNewestServerTimes++
				this.getServerList()
			}
		} else {
			console.log("登录登录服成功", res);
			this.loginR = res;
			if (res.newRole) {
				this.newRole = true;
			}
			this.isMerged = !!res.isMerged
			this._loginStatus = SocketStatusType.LOGIN_LOGIN_SUCCESS;
			this.loginTime = TimerManager.Ins.getServerTime()
			this.dispatchEvent(AgentEventType.LoginLoginSuccess, this._loginStatus);
		}
	}

	private _onLoginRequestTimeoutHandler(target: SocketMgr, args: any) {
		if (!args || !args[0] || args[0][1] != "LoginRequestTimeout") {
			return;
		}

		if (this._connectSockectTryTimes > 0) {
			this._connectSockectTryTimes--;
			console.log("连接登录服超时，2s后重试");
			TimeMgr.Ins.callLater(2, this.loginLoginServer.bind(this));
		} else {
			LoginMgr.Ins.loginStageType = LoginStageType.CollectLoginTimeout;
			this.dispatchEvent(AgentEventType.LoginLoginError, { errorMsg: "LoginRTimeout" });
		}
	}

	private socketConnectLoginFailHandler() {
		if (this._connectSockectTryTimes > 0) {
			this._connectSockectTryTimes--;
			let protocolPrefix = HttpMgr.Ins.isHttps ? "wss://" : "ws://";
			let serverAddress = protocolPrefix + this.selectServer.s_ip + ":" + this.selectServer.sPort;
			console.log("登录服Socket链接失败， 2s后重试", serverAddress);
			TimeMgr.Ins.callLater(2, this._connectLoginServer.bind(this));
		} else {
			this._loginStatus = SocketStatusType.Error;
			LoginMgr.Ins.loginStageType = LoginStageType.CollectLoginSocketFaild;
			this.dispatchEvent(AgentEventType.LoginLoginError);
		}
	}

	private socketConnectLoginErrorHandler() {
		// if (LoginMgr.Ins.loginStageType >= LoginStageType.CollectGameServer) {
		// 	return;
		// }
		this._loginStatus = SocketStatusType.Error;
		LoginMgr.Ins.loginStageType = LoginStageType.CollectLoginSocketErr;
		this.dispatchEvent(AgentEventType.LoginLoginError);
	}

	/**
	 * @description: 连接游戏服
	 */
	public connectGameServer() {
		//准备连接游戏服
		LoginMgr.Ins.loginStageType = LoginStageType.CollectGameServer;
		this._connectSockectTryTimes = 3;
		this._connectGameServer();
	}
	private _connectGameServer(): void {
		SocketMgr.Ins.close();

		SDKMgr.Ins.nodeRecord(ReportType.RequireConnectGameServer);
		let prefix = HttpMgr.Ins.isHttps ? "wss://" : "ws://";
		let serverAddress = prefix + (HttpMgr.Ins.isHttps ? this.loginR.role.sGameUrl : this.loginR.role.gameUrl);
		SocketMgr.Ins.init(serverAddress);
		SocketMgr.Ins.clearListeners();
		SocketMgr.Ins.addListener(SocketEventType.Connected, this.socketConnectGameHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.ConnectFail, this.socketConnectGameFailHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.Close, this.socketConnectGameErrorHandler, this);
		SocketMgr.Ins.addListener(SocketEventType.MsgTimeout, this._onLoginGameRequestFailHandler, this);
		//链接服务器
		SocketMgr.Ins.connect();
	}

	private socketConnectGameHandler() {
		this._connectSockectTryTimes = 3;
		SDKMgr.Ins.nodeRecord(ReportType.ConnectGameServerSucc);
		this._loginStatus = SocketStatusType.LOGIN_LOGIN_SUCCESS;
		this.loginGameServerSuccess();
	}

	private socketConnectGameFailHandler() {
		if (this._connectSockectTryTimes > 0) {
			this._connectSockectTryTimes--;
			let prefix = HttpMgr.Ins.isHttps ? "wss://" : "ws://";
			let serverAddress = prefix + (HttpMgr.Ins.isHttps ? this.loginR.role.sGameUrl : this.loginR.role.gameUrl);
			console.log("游戏服Socket链接失败， 2s后重试", serverAddress);
			TimeMgr.Ins.callLater(2, this._connectGameServer.bind(this));
		} else {
			this._loginStatus = SocketStatusType.Error;
			this.dispatchEvent(AgentEventType.LoginGameError);
			LoginMgr.Ins.loginStageType = LoginStageType.CollectGameSocketFaild;
		}
	}

	private socketConnectGameErrorHandler() {
		// if (LoginMgr.Ins.loginStageType >= LoginStageType.PreLoadGameRes) {
		// 	return;
		// }

		this._loginStatus = SocketStatusType.Error;
		this.dispatchEvent(AgentEventType.LoginGameError);
		LoginMgr.Ins.loginStageType = LoginStageType.CollectGameSocketErr;
	}

	/**
	 * @description: 开始登录游戏服
	 */
	private loginGameServerSuccess() {
		SocketMgr.Ins.setIgnoreHook(2, 2);
		if (!LoginMgr.Ins.parseConfigDone)
			SocketMgr.Ins.isHookMsg = true;

		//登录
		let loginGameC2S = new LoginGame_LoginGame_C2S();
		loginGameC2S.name = AgentMgr.Ins.account;
		loginGameC2S.sessionkey = AgentMgr.Ins.loginR.role.sessionkey;
		loginGameC2S.deviceId = "";
		loginGameC2S.playerId = AgentMgr.Ins.loginR.role.playerId;
		loginGameC2S.username = AgentMgr.Ins.loginR.role.name;
		loginGameC2S.codeVersion = "1.0.0.0";

		SDKMgr.Ins.nodeRecord(ReportType.RequireLogin);
		LoginGameProxy.Ins.LoginGameRequest(loginGameC2S, [this.loginGameSuccessHandler.bind(this), "LoginGameRequestMsgTimeout"]);
	}

	/**
	 * 游戏服登陆成功
	 */
	private loginGameSuccessHandler(res: LoginGameR_LoginGame_S2C) {
		if (res.err > 0) {
			SDKMgr.Ins.nodeRecord(ReportType.LoginFail);
			console.log("登录游戏服失败", res);
			this.loginGameR = undefined;
			this._loginStatus = SocketStatusType.Error;
			LoginMgr.Ins.loginStageType = LoginStageType.CollectGameServerFaild;
			this.dispatchEvent(AgentEventType.LoginGameError, { errorCode: res.err });
		} else {
			SDKMgr.Ins.nodeRecord(ReportType.LoginSucc);
			console.log("登录游戏服成功", res);
			this.loginGameR = res;
			GameMgr.Ins.updateTimeDValue(res.sysDt, res.timeZone);
			this._loginStatus = SocketStatusType.GAME_LOGIN_SUCCESS;
			this.dispatchEvent(AgentEventType.LoginGameSuccess, this._loginStatus);
		}
	}

	/**
	 * 游戏服登录超时
	 * @param target
	 * @param args
	 */
	private _onLoginGameRequestFailHandler(target: SocketMgr, args: any) {
		if (!args || !args[0] || args[0][1] != "LoginGameRequestMsgTimeout") {
			return;
		}

		if (this._connectSockectTryTimes > 0) {
			this._connectSockectTryTimes--;
			console.log("连接游戏服超时，2s后重试");
			TimeMgr.Ins.callLater(2, this.loginGameServerSuccess.bind(this));
		} else {
			LoginMgr.Ins.loginStageType = LoginStageType.CollectGameTimeout;
			this.dispatchEvent(AgentEventType.LoginGameError);
		}
	}

	/**
	 * 切换服务器Socket
	 */
	public swicthServer() {
		SocketMgr.Ins.close();

		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "set_switchServer");
		argsDic.add("username", this._account);
		argsDic.add("unitServer", this._selectServer.s_id + "");
		argsDic.add("platform", this._platform);
		GameHttp.get(HostType.GetServer, argsDic);

		if (this._selectServer.pt_id) {
			AgentConfig.Ins.PtId = this._selectServer.pt_id + "";
			let agent = (<any>window).agent;
			if (agent) {
				agent.PtId = this._selectServer.pt_id + "";
			}
		}

		this.connectLoginServer();

		SDKMgr.Ins.nodeRecord(ReportType.SelectServer)
	}

	public manualClose() {
		UIMgr.Ins.close(NetRecontentView);
		GameMgr.Ins.stopPingSche();
		SocketMgr.Ins.clearListeners();
		SocketMgr.Ins.close();
	}

	/**
	 * @description: 获取浏览器传入的参数
	 */
	// public GetUrlParamDic(): Dictionary<string, string> {
	//     let url = localStorage.getItem(AgentMgr.entryUrlKey);
	//     if (url != null && url.indexOf("?") >= 0) {
	//         let tempSplits = url.split("?");
	//         if (tempSplits.length >= 2) {
	//             let argsStr = tempSplits[1];
	//             argsStr = argsStr.replace(" ", "");
	//             if (argsStr.length > 0) {
	//                 let argArr = argsStr.split("&");
	//                 if (argArr.length > 0) {
	//                     let dic: Dictionary<string, string> = new Dictionary<string, string>();
	//                     for (let i = 0; i < argArr.length; i++) {
	//                         let proStr = argArr[i];
	//                         if (proStr.indexOf("=") >= 0) {
	//                             let proArr = proStr.split("=");
	//                             let key = proArr[0];
	//                             let value = proArr[1];
	//                             if (key.length > 0 && value.length > 0) {
	//                                 dic.add(key, value);
	//                             }
	//                         }
	//                     }

	//                     return dic;
	//                 }
	//             }

	//         }
	//     }

	//     return null;
	// }

	/**
	 * @description: sdk登录回调
	 * @param account
	 */
	private sdkLoginCallback(target: any, args: any[]) {
		let json = args[0];
		this._account = json["s_uid"] + "";
		this._sdkToken = json["verify_token"];
		this.tryLoginAccount = this.account;
		this._loginExtData = json["ext"] || {};

		this._cch_id = json[AgentMgr.cch_id] || ""
		this._app_id = json[AgentMgr.app_id] || ""
		this._package_id = json[AgentMgr.package_id] || ""

		console.log("sdk登陆成功", this._account, this._sdkToken);

		let SubPlatformCchidMap = SDKMgr.Ins.getPerformConfig(PerformType.SubPlatformCchidMap, "");
		if (SubPlatformCchidMap) {
			let decodeBase64 = EncodeUtils.decodeBase64(SubPlatformCchidMap);
			let SubPlatformCchidMapObj = JSON.parse(decodeBase64);
			if (SubPlatformCchidMapObj) {
				let subPlatform = SubPlatformCchidMapObj[this._cch_id];
				if (subPlatform) {
					this._subPlatform = subPlatform;
					console.log("设置subPlatform成功，cchid 映射  " + this._cch_id + "  " + subPlatform);
				} else {
					console.log(`未找到 cchid ${this._cch_id} 映射，忽略 subPlatform`);
				}
			}
		}

		let SubPlatformConfig = SDKMgr.Ins.getPerformConfig(PerformType.SubPlatformConfig, "");
		if (SubPlatformConfig) {
			let decodeBase64 = EncodeUtils.decodeBase64(SubPlatformConfig);
			let SubPlatformConfigObj = JSON.parse(decodeBase64);
			if (SubPlatformConfigObj && this._subPlatform) {
				let subCheckConfig = SubPlatformConfigObj[this._subPlatform];
				if (subCheckConfig) {
					for (let t in subCheckConfig) {
						AgentConfig.Ins.checkConfig[t] = subCheckConfig[t];
					}
					console.log(`重置CheckConfig数据成功，cchid 映射 ${this._cch_id}，subCheckConfig数据 ===`);
					console.log(subCheckConfig);
				} else {
					console.log(`未找到 subPlatform ${this._subPlatform} CheckConfig数据，忽略 CheckConfig重置`);
				}
			}
		}

		this.login(this.account);
	}

	/**
	 * @description: sdk登出回调
	 * @param account
	 */
	private sdkLogoutCallback(target: any, args: any[]) {
		let json = args[0];
		if (json.code && (json.code == 8 || json.code == 35)) {
			if (AgentConfig.Ins.clientType == CLIENT_TYPE.Android || AgentConfig.Ins.clientType == CLIENT_TYPE.iOS) {
				this._account = "";
			}
			GameMgr.Ins.restart();
		}
	}

	/**
	 * 创博引导好评功能
	 */
	private sdkCBCommentHandler() {
		let msg = {
			"method": "scoreInApp",
		}
		NativeCaller.Ins.call(JSON.stringify(msg));
	}

	public clear(): void {
		this.loginR = undefined;
		this._tryConnectNewestServerTimes = 0
	}
}
