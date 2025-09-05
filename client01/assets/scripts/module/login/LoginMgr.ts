import { AgentEventType } from "../../core/agent/AgentEventType";
import { AgentConfig, HostType } from "../../AgentConfig";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Listener } from "../../extension/eventListener/Listener";
import { ConfigParser } from "../../config/ConfigParser";
import { LangParser } from "../../config/LangParser";
import { PreloadConfigParser } from "../../config/PreloadConfigParser";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { CLIENT_TYPE, LanguageTypeMap2ConfigName, PerformType } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { GameMgr } from "../../core/manager/GameMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { TooltipMgr } from "../../core/tooltip/TooltipMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { ConifgParserEventType } from "../../extension/eventListener/types/ConifgParserEventType";
import { LanguageType } from "../../extension/language/LanguageType";
import { LogMgr } from "../../extension/log/LogMgr";
import { resource } from "../../extension/resources/ResourceManager";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SocketEventType } from "../../extension/socket/types/SocketEventType";
import { SocketStatusType } from "../../extension/socket/types/SocketStatusType";
import { BinaryReader } from "../../extension/stream/buffer/BinaryReader";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { DateUtils } from "../../extension/utils/DateUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { QuickLZ } from "../../extension/zlib/QuickLZ";
import { GetLoginGameCommonInfoR_LoginGame_S2C, GetLoginGameCommonInfo_LoginGame_C2S } from "../../proxy/proto/LoginGameProto";
import { LoginR_Login_S2C } from "../../proxy/proto/LoginProto";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HangUpView } from "../hangup/HangUpView";
import { MainView } from "../main/MainView";
import { MinGameFull } from "../min_game/MinGameFull";
import { PopMsgView } from "../popMessage/PopMsgView";
import { SettingModule } from "../setting/SettingModule";
import { TooltipView } from "../tooltip/TooltipView";
import { LoginEmptyView } from "./LoginEmptyView";
import { LoginView } from "./LoginView";
import { IMaintainedTipsDialogView, MaintainedTipsDialogView } from "./MaintainedTipsDialogView";
import { SplashScreenView } from "./SplashScreenView";
import { FakeGameConfig } from "./types/FakeGameEnum";
import { LoginMgrEventType } from "./types/LoginMgrEventType";
import { LoginStageType } from "./types/LoginStageType";
import { WaitServerOpenPanel } from "./WaitServerOpenPanel";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../main/MainBtnConfig";
import { NoticeType } from "../notice/NoticeType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { GashaponMainView } from "../gasha/GashaponMainView";
import { HANDUP_BTN_GROUP_CONFIG } from "../hangup/HangUpToolsBtnConfig";
import { ShenHeMgr } from "./ShenHeMgr";
import { AnnouncementPanel, AnnouncementPanelType } from "../common/view/AnnouncementPanel";

export class LoginMgr extends Listener<LoginMgrEventType, LoginMgr> {
	private static _ins: LoginMgr;
	public static get Ins(): LoginMgr {
		if (!LoginMgr._ins) {
			LoginMgr._ins = new LoginMgr();
		}
		return LoginMgr._ins;
	}

	public _auto: boolean = false;

	private _loadConfigRetryTime: number = 3;

	private _parseConfigDone = false
	get parseConfigDone() {
		return this._parseConfigDone
	}
	// 登录提示状态
	private _loginStage: number = LoginStageType.InitGame;
	public get loginStageType() {
		return this._loginStage;
	}
	public set loginStageType(loginStage: number) {
		this._loginStage = loginStage;
		this.dispatchEvent(LoginMgrEventType.StageChanged, this._loginStage);
	}

	/**
	 * @description: 初始化登录模块数据
	 */
	public start() {
		LoginMgr._ins.addEvent();

		this._parseConfigDone = false

		// 清除checking缓存
		SDKMgr.Ins.clearCache();
		this.initAgent()
		// // 小游戏在进游戏逻辑前agent就已经拉取完毕了，这里直接判断是否打开马甲游戏
		// if (SDKMgr.Ins.getPerformConfig(PerformType.FakeGame, '')) {
		// 	UIMgr.Ins.open(WatermelonMinGameView, UILayerType.View);
		// } else {
		// 	SDKMgr.Ins.nodeRecord(ReportType.LoadLoginView);
		// 	UIMgr.Ins.open(LoginView, UILayerType.View);
		// 	UIMgr.Ins.open(LoginEmptyView, UILayerType.View);
		// }
	}

	private initAgent() {
		//获取AgentConfig
		AgentConfig.Ins.init();

	}


	private _onSDKInited() {
		//初始化代理配置
		AgentMgr.Ins.init();
		AgentMgr.Ins.loginStatus = SocketStatusType.Init;
		this.loginStageType = LoginStageType.InitGame;

		// 小游戏在进游戏逻辑前agent就已经拉取完毕了，这里直接判断是否打开马甲游戏
		let fakeGameKey = SDKMgr.Ins.getPerformConfig(PerformType.FakeGame, "");
		let fakeGame = FakeGameConfig[fakeGameKey];
		//@ts-ignore
		let blockGuideGame = window.urlKV && window.urlKV.blockGuideGame
		//审核服强制进
		if (fakeGame && (!blockGuideGame || SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false))) {
			UIMgr.Ins.open(fakeGame, UILayerType.View);
		} else {
			this._enterMainGameView();
		}
	}

	private _onLoadLoginViewSucc(): void { }

	public LoadLangConifg(loadCompleteCb: Function): void {
		// 加载多语言配置
		// SDKMgr.Ins.nodeRecord(ReportType.LoadPreConfig);
		this._loadConfigRetryTime = 3;
		this._loadLangConifg(loadCompleteCb);
	}

	private _loadLangConifg(loadCompleteCb: Function) {
		let configVer = AgentConfig.Ins.configVer;
		let lang = SettingModule.Ins.language;
		if (configVer) {
			let server = AgentConfig.Ins.getHost(HostType.Resource);
			let configPath = cc.path.join(server, "config", `${LanguageTypeMap2ConfigName[lang]}.${configVer}.bin`);
			resource.ResourceManager.sInstance.loadRemote(configPath, { ext: ".bin" }, (err, asset) => {
				if (err) {
					if (this._loadConfigRetryTime > 0) {
						this._loadConfigRetryTime--;
						this._loadLangConifg(loadCompleteCb);
					} else {
						LoginMgr.Ins.loginStageType = LoginStageType.LoadLangConfigFaild;
					}
					return;
				}

				resource.ResourceManager.sInstance.cacheAsset(asset);
				this.parseLangConfig(asset, loadCompleteCb);
			});
		} else {
			let configPath = `login/config/${LanguageTypeMap2ConfigName[lang]}`;
			resource.ResourceManager.sInstance.load(configPath, cc.Asset, (err, asset) => {
				if (err) {
					if (this._loadConfigRetryTime > 0) {
						this._loadConfigRetryTime--;
						this._loadLangConifg(loadCompleteCb);
					} else {
						LoginMgr.Ins.loginStageType = LoginStageType.LoadLangConfigFaild;
					}
					return;
				}

				resource.ResourceManager.sInstance.cacheAsset(asset);
				this.parseLangConfig(asset, loadCompleteCb);
			});
		}
	}

	public LoadPreloadConifg(loadCompleteCb: Function): void {
		// 加载前置配置
		SDKMgr.Ins.nodeRecord(ReportType.LoadPreConfig);
		this._loadConfigRetryTime = 3;
		this._loadPreloadConifg(loadCompleteCb);
	}

	private _loadPreloadConifg(loadCompleteCb: Function) {
		let configVer = AgentConfig.Ins.configVer;
		if (configVer) {
			let server = AgentConfig.Ins.getHost(HostType.Resource);
			let configPath = cc.path.join(server, "config", `preload_config.${configVer}.bin`);
			resource.ResourceManager.sInstance.loadRemote(configPath, { ext: ".bin" }, (err, asset) => {
				if (err) {
					if (this._loadConfigRetryTime > 0) {
						this._loadConfigRetryTime--;
						this._loadPreloadConifg(loadCompleteCb);
					} else {
						LoginMgr.Ins.loginStageType = LoginStageType.LoadPreLoadConfigFaild;
					}
					return;
				}

				resource.ResourceManager.sInstance.cacheAsset(asset);
				this.parsePerloadConfig(asset, loadCompleteCb);
			});
		} else {
			let configPath = "login/config/preload_config";
			resource.ResourceManager.sInstance.load(configPath, cc.Asset, (err, asset) => {
				if (err) {
					if (this._loadConfigRetryTime > 0) {
						this._loadConfigRetryTime--;
						this._loadPreloadConifg(loadCompleteCb);
					} else {
						LoginMgr.Ins.loginStageType = LoginStageType.LoadPreLoadConfigFaild;
					}
					return;
				}

				resource.ResourceManager.sInstance.cacheAsset(asset);
				this.parsePerloadConfig(asset, loadCompleteCb);
			});
		}
	}

	//外部步骤
	public doLogin() {
		if (!AgentConfig.Ins.loadAgentSucc) {
			return;
		}

		if (AgentConfig.Ins.useThirdSystem) {
			if (AgentMgr.Ins.account && AgentConfig.Ins.clientType != CLIENT_TYPE.Android) {
				LoginMgr.Ins.loginStageType = LoginStageType.DoLoginSucc;
				AgentMgr.Ins.dispatchEvent(AgentEventType.LoginPhpSuccess, AgentMgr.Ins.account);
				return
			}
			LoginMgr.Ins.loginStageType = LoginStageType.DoLogin;
			SDKMgr.Ins.sdk.login();
		} else {
			//内网
			let lastLoginAccount = AgentMgr.Ins.getLastLoginAccount();
			if (lastLoginAccount == "") {
				//走注册流程
				// JumpMgr.Ins.jumpTo(UserCenterView);
				//自动注册自动登录
				lastLoginAccount = new Date().getTime() + "";
				LoginMgr.Ins.loginStageType = LoginStageType.DoRegister;
				AgentMgr.Ins.register(lastLoginAccount);
			} else {
				//走登录流程
				LoginMgr.Ins.loginStageType = LoginStageType.DoLogin;
				AgentMgr.Ins.login(lastLoginAccount);
			}
		}
	}

	/**
	 * @description: 开始连接服务器
	 */
	public doConnectServer() {
		if (!AgentMgr.Ins.selectServer) {
			PopMgr.Ins.show(i18n("缺少有效的服务器信息！"));
			this.dispatchEvent(LoginMgrEventType.unselectedServer);
			return;
		}

		if (AgentMgr.Ins.selectServer.s_healthStatus == 4) {
			// PopMgr.Ins.show("服务器正在维护中！");

			// 展示维护中提示界面
			let argsDic = new Dictionary<string, string>();
			argsDic.add("action", "game_notice");
			argsDic.add("game_notice", "0");
			argsDic.add("language", "cn");
			GameHttp.get(HostType.Center, argsDic, (error: any, jsStr: string) => {
				let data = JSON.parse(jsStr);

				let content = i18n("正在维护中！！！");
				if (!error && data["status"] == true) {
					content = data["notice"];
				}

				let viewData: IMaintainedTipsDialogView = {
					tipStr: content,
					comfirmCB: () => {
						// GameMgr.Ins.restart();
					},
				};
				UIMgr.Ins.open(MaintainedTipsDialogView, UILayerType.View, viewData);
				this.dispatchEvent(LoginMgrEventType.Maintained);
			});

			return;
		}

		//准备连接登录服
		AgentMgr.Ins.connectLoginServer();
	}

	/**
	 * @description: UI打开动画播放完
	 * @param {UIMgr} target
	 * @param {any} args
	 */
	private _onViewOpenAnimationDoneHandler(target: UIMgr, args: any[]) {
		let name: string = args != null ? args[0] : null;
		if (name == null) {
			return;
		}

		if (name == ClassUtils.getClassName(LoginView)) {
			this._onLoadLoginViewSucc();
		} else if (UIMgr.Ins.isOpen(HangUpView) && UIMgr.Ins.isOpen(MainView)) {
			//所有数据准备就绪

			// 需要提前打开小游戏
			//@ts-ignore
			let blockGuideGame = window.urlKV && window.urlKV.blockGuideGame
			if (SDKMgr.Ins.getPerformConfig(PerformType.MinGame, 0) && !blockGuideGame) {
				UIMgr.Ins.open(MinGameFull, UILayerType.ExtGame)
			}
			// 预加载抽卡帧动画
			let loadList = [];
			for (let i = 0; i <= 49; i++) {
				loadList.push(`gacha/spine/choukaAni/frame_${i}.png`);
			}
			resource.ResourceManager.sInstance.loadList(loadList, cc.SpriteFrame, (err: Error, list: cc.SpriteFrame[]) => {
				if(err == null){
					for (let i = 0; i < list.length; ++i) {
						resource.ResourceManager.sInstance.cacheAsset(list[i]);
					}
				}

				// 延迟关闭登录界面和抛出 StartGame事件
				TimeMgr.Ins.callLater(1, () => {
					this.dispatchEvent(LoginMgrEventType.StartGame);
					UIMgr.Ins.close(LoginEmptyView, true);
					this.removeEvent();
				});

			});

		}
	}

	// 各种登录完成后进入游戏，启动游戏逻辑
	private startLogic(s2c: GetLoginGameCommonInfoR_LoginGame_S2C) {
		if (s2c.err) {
			LoginMgr.Ins.loginStageType = LoginStageType.GetGameDataFaild;
			return;
		}

		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
		LoginMgr.Ins.loginStageType = LoginStageType.StartGame;
		this.dispatchEvent(LoginMgrEventType.GetUserInfoSucceed, s2c);
	}

	private _agentConfigAllLoadDoneHander() {
		////////// 无需加载语言配置 //////////
		let dontLoadLangConfig = () => {
			//
			setGetCodeFun((str: string) => {
				return str;
			});

			// 中文版本无需加载语言配置
			this._loadLangConfigComplete();
		};

		let lang = SettingModule.Ins.language;
		if (lang == LanguageType.Chinese || lang == LanguageType.Default) {
			dontLoadLangConfig();
		} else {
			//
			setGetCodeFun(LangParser.getCode.bind(LangParser));

			// 加载多语言配置
			LoginMgr.Ins.LoadLangConifg(this._loadLangConfigComplete.bind(this));
		}
		// 审核服配置
		ShenHeMgr.Ins.init();

		//初始化sdk
		if (AgentConfig.Ins.agent.SplashScreenAdvice) {
			// 先打开游戏忠告闪屏，后初始化sdk
			UIMgr.Ins.open(SplashScreenView, UILayerType.View);
			TimeMgr.Ins.callLater(2.5, () => {
				UIMgr.Ins.close(SplashScreenView);
				this._onSDKInited()
				// SDKMgr.Ins.sdkInit(this._onSDKInited.bind(this));
			})
		} else {
			// 直接初始化sdk
			this._onSDKInited()
			// SDKMgr.Ins.sdkInit(this._onSDKInited.bind(this));
		}

	}

	private _loadLangConfigComplete() {

	}

	private _enterMainGameView(): void {
		AgentConfig.Ins.getCheckConfigRemote();
		SDKMgr.Ins.nodeRecord(ReportType.LoadLoginView);
		UIMgr.Ins.open(LoginView, UILayerType.View);
		UIMgr.Ins.open(LoginEmptyView, UILayerType.View);

	}

	/////////////////////////////////////////多语言配置/////////////////////////////////////////

	// 解析多语言配置
	private parseLangConfig(asset: cc.Asset, loadCompleteCb: Function) {
		// SDKMgr.Ins.nodeRecord(ReportType.LoadPreConfigDone);

		let buffer = resource.AssetUtils.getBytes(asset);
		buffer = QuickLZ.decompress(buffer);
		let reader = new BinaryReader();
		reader.init(buffer);

		let parser = new LangParser();
		// parser.writeBinaryData(
		// 	reader,
		// 	() => {
		// 		SDKMgr.Ins.nodeRecord(ReportType.ParsePreConfigDone);

		// 		resource.ResourceManager.sInstance.uncacheAsset(asset);

		// 		// 初始化奖励处理模块
		// 		EntityDataParser.Ins.loadCacheData();

		// 		// 先初始化 pop/toolTip
		// 		TooltipMgr.Ins.init(TooltipView, UIMgr.Ins);
		// 		PopMgr.Ins.init(PopMsgView, UIMgr.Ins);

		// 		loadCompleteCb && loadCompleteCb();
		// 	},
		// 	400000
		// );

		if (parser.writeBinaryDataImmediately(reader)) {
			// SDKMgr.Ins.nodeRecord(ReportType.ParsePreConfigDone);
			resource.ResourceManager.sInstance.uncacheAsset(asset);

			// // 初始化奖励处理模块
			// EntityDataParser.Ins.loadCacheData();

			// // 先初始化 pop/toolTip
			// TooltipMgr.Ins.init(TooltipView, UIMgr.Ins);
			// PopMgr.Ins.init(PopMsgView, UIMgr.Ins);

			loadCompleteCb && loadCompleteCb();
		}
	}

	/////////////////////////////////////////基础配置/////////////////////////////////////////

	// 解析前置配置
	private parsePerloadConfig(asset: cc.Asset, loadCompleteCb: Function) {
		SDKMgr.Ins.nodeRecord(ReportType.LoadPreConfigDone);

		let buffer = resource.AssetUtils.getBytes(asset);
		buffer = QuickLZ.decompress(buffer);
		let reader = new BinaryReader();
		reader.init(buffer);

		let parser = new PreloadConfigParser();
		// parser.writeBinaryData(
		// 	reader,
		// 	() => {
		// 		SDKMgr.Ins.nodeRecord(ReportType.ParsePreConfigDone);

		// 		resource.ResourceManager.sInstance.uncacheAsset(asset);

		// 		// 初始化奖励处理模块
		// 		EntityDataParser.Ins.loadCacheData();

		// 		// 先初始化 pop/toolTip
		// 		TooltipMgr.Ins.init(TooltipView, UIMgr.Ins);
		// 		PopMgr.Ins.init(PopMsgView, UIMgr.Ins);

		// 		loadCompleteCb && loadCompleteCb();
		// 	},
		// 	400000
		// );

		if (parser.writeBinaryDataImmediately(reader)) {
			SDKMgr.Ins.nodeRecord(ReportType.ParsePreConfigDone);
			resource.ResourceManager.sInstance.uncacheAsset(asset);

			// 初始化奖励处理模块
			EntityDataParser.Ins.loadCacheData();

			// 先初始化 pop/toolTip
			TooltipMgr.Ins.init(TooltipView, UIMgr.Ins);
			PopMgr.Ins.init(PopMsgView, UIMgr.Ins);

			loadCompleteCb && loadCompleteCb();
		}
	}

	/////////////////////////////////////////PHP事件////////////////////////////////////////////

	/**
	 * @description: PHP登录成功
	 */
	private phpLoginSuccessHandler(target: AgentMgr, args: any[]) {
		PopMgr.Ins.show(i18n("登录成功，欢迎回来"));
		SDKMgr.Ins.nodeRecord(ReportType.PhpLoginSucc);
		// 预注册弹窗
		if (SDKMgr.Ins.getPerformConfig(PerformType.IsPreRegOpen, false)) {
			UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
				type: AnnouncementPanelType.PreReg,
			})
		}
		if (AgentMgr.Ins.selectServer) {
			this.dispatchEvent(LoginMgrEventType.GetServerListSucceed);
		} else {
			AgentMgr.Ins.getPlayerServer();
		}
	}
	/**
	 * @description: PHP登录成功
	 */
	private waitServerOpenHandler(target: AgentMgr, args: any[]) {
		SDKMgr.Ins.nodeRecord(ReportType.WaitServerOpen);
		UIMgr.Ins.open(WaitServerOpenPanel, UILayerType.View)
	}

	/////////////////////////////////////////PHP注册事件////////////////////////////////////////////

	/**
	 * @description: 注册成功
	 */
	private registerSuccessHandler(target: AgentMgr, args: any[]) {
		// PopMgr.Ins.show("注册成功");
		LoginMgr.Ins.loginStageType = LoginStageType.DoLogin;
		AgentMgr.Ins.login(args[0]);
	}

	/**
	 * @description: 注册失败
	 */
	private registerFailedHandler(target: AgentMgr, args: any[]) {
		PopMgr.Ins.show(i18n("注册失败"));
		// this._onFailed();
	}

	/////////////////////////////////////////服务器列表相关////////////////////////////////////////////

	/**
	 * @description: 获取服务器列表成功
	 */
	private getServerListSuccessHandler(target: AgentMgr, args: any[]) {
		console.log("拉取服务器列表成功", AgentMgr.Ins.allServerData);
		this.dispatchEvent(LoginMgrEventType.GetServerListSucceed);
	}


	private _getAllServerListSuccessHandler(target: AgentMgr, args: any[]) {
		console.log("拉取所有服务器列表成功", AgentMgr.Ins.allServerData);
		if (this.loginStageType == LoginStageType.CollectLoginServerFaild) {

			if (AgentMgr.Ins.tryConnectNewestServerTimes >= 3) {
				let allServerData = AgentMgr.Ins.allServerData
				let maxLevelServer = undefined
				let maxLevel = -1
				allServerData.forEach(e => {
					for (let index in e.list) {
						let serverInfo = e.list[index]
						if (serverInfo.playerList) {
							if (Number(serverInfo.playerList.lev) >= maxLevel) {
								maxLevel = Number(serverInfo.playerList.lev)
								maxLevelServer = serverInfo
							}
						}
					}
				})
				if (maxLevelServer) {
					AgentMgr.Ins.selectServer = maxLevelServer
					AgentMgr.Ins.swicthServer()
					PopMgr.Ins.show(`进入最新服失败，尝试进入其他服`)
				} else {
					let recommend = AgentMgr.Ins.recommendServer
					if (recommend.length > 0) {
						//一般到这都是0进不去了 试试1
						AgentMgr.Ins.selectServer = recommend[1] || recommend[0]
						AgentMgr.Ins.swicthServer()
					} else {
						PopMgr.Ins.show(`没有最新服`)
					}
				}
			} else {
				let recommend = AgentMgr.Ins.recommendServer
				if (recommend.length > 0) {
					AgentMgr.Ins.selectServer = recommend[0]
					AgentMgr.Ins.swicthServer()
				} else {
					PopMgr.Ins.show(`没有最新服`)
				}
			}
		}
	}

	/**
	 * @description: 获取服务器列表失败
	 */
	private getServerFailHandler(target: AgentMgr, args: any[]) {
		let info = i18n("获取服务器列表失败，请检查网络！");
		if (AgentMgr.Ins.serverOpenInfo.openTime) {
			//服务器还没开
			this.loginStageType = LoginStageType.WaitServerOpen;
			AgentMgr.Ins.dispatchEvent(AgentEventType.WaitServerOpen);
		} else {
			PopMgr.Ins.show(info);
			LogMgr.logError(info);
		}
		// this._onFailed();
	}

	/////////////////////////////////////////登陆服相关////////////////////////////////////////////

	/**
	 * 登录登录服成功
	 */
	private loginloginSuccessHandler(res: LoginR_Login_S2C) {
		console.log("登录服登录成功");
		//创建本地用户缓存库
		UserCacheMgr.Ins.login(AgentMgr.Ins.loginR.role.playerId.toString());
		//登陆游戏服
		AgentMgr.Ins.connectGameServer();
	}

	/////////////////////////////////////////游戏服相关////////////////////////////////////////////

	/**
	 * 登录游戏服成功
	 * @param target
	 * @param args
	 */
	private connectGameServerSuccessHandler(target: AgentMgr, args: any[]) {
		this.dispatchEvent(LoginMgrEventType.LoginGameServerSucceed);
		this.startLoadResourceBundle();
	}

	/////////////////////////////////////////游戏配置////////////////////////////////////////////

	private startLoadResourceBundle() {
		this._loadConfigRetryTime = 3;
		this.loadResourceBundle();
	}

	private loadResourceBundle() {
		//换个加载位置
		console.log("开始加载resources", DateUtils.getNowDateString());
		SDKMgr.Ins.nodeRecord(ReportType.LoadResourceBundle);
		LoginMgr.Ins.loginStageType = LoginStageType.PreLoadGameRes;
		cc.assetManager.loadBundle("resources", this.loadResourceBundleComplete.bind(this));
	}

	/**
	 * @description: 开始加载配置文件
	 */
	private loadResourceBundleComplete(err: Error, bundle: cc.AssetManager.Bundle) {
		console.log("开始加载config", DateUtils.getNowDateString());

		if (err) {
			if (this._loadConfigRetryTime > 0) {
				this._loadConfigRetryTime--;
				this.loadResourceBundle();
			} else {
				LoginMgr.Ins.loginStageType = LoginStageType.PreLoadGameResFaild;
			}
			return;
		}

		this._loadConfigRetryTime = 3;
		SDKMgr.Ins.nodeRecord(ReportType.LoadResourceBundleSucc);
		this.LoadConifg();
	}

	private LoadConifg() {
		LoginMgr.Ins.loginStageType = LoginStageType.LoadConfig;
		SDKMgr.Ins.nodeRecord(ReportType.LoadConfig);
		// 加载配置

		let configVer = AgentConfig.Ins.configVer;
		if (configVer) {
			let server = AgentConfig.Ins.getHost(HostType.Resource);
			let configPath = cc.path.join(server, "config", `config.${configVer}.bin`);
			console.log("configPath ------------", configPath,"server  -------",server);
			resource.ResourceManager.sInstance.loadRemote(configPath, { ext: ".bin" }, this.startParseConfig.bind(this));
		} else {
			let configPath = ResPathUtils.getConfigPath("config");
			// 审核服读取独立的审核服配置文件
			if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
				configPath = ResPathUtils.getConfigPath("config_sh");
			}
			console.log("configPath222 ------------", configPath);
			resource.ResourceManager.sInstance.load(configPath, cc.Asset, this.startParseConfig.bind(this));
		}
	}

	// 解析配置
	private startParseConfig(error: Error, asset: cc.Asset) {
		if (error) {
			if (this._loadConfigRetryTime > 0) {
				this._loadConfigRetryTime--;
				this.LoadConifg();
			} else {
				LoginMgr.Ins.loginStageType = LoginStageType.LoadConfigFaild;
			}
			return;
		}

		console.log("开始解析config", DateUtils.getNowDateString());
		console.log("asset   ------------", asset.toString());
		SDKMgr.Ins.nodeRecord(ReportType.LoadConfigDone);
		resource.ResourceManager.sInstance.cacheAsset(asset);
		let buffer = resource.AssetUtils.getBytes(asset);
		LoginMgr.Ins.loginStageType = LoginStageType.LoadConfigZip;
		buffer = QuickLZ.decompress(buffer);
		SDKMgr.Ins.nodeRecord(ReportType.LoadConfigZipDone);
		let reader = new BinaryReader();
		reader.init(buffer);
		LoginMgr.Ins.loginStageType = LoginStageType.ConfigParsingInit;

		let parser = new ConfigParser();
		SDKMgr.Ins.nodeRecord(ReportType.LoadConfigParserInid);
		parser.addListener(ConifgParserEventType.Start, () => SDKMgr.Ins.nodeRecord(ReportType.ParseConfigStart), this);
		parser.addListener(ConifgParserEventType.ReadTabelError, () => SDKMgr.Ins.nodeRecord(ReportType.ParseConfigReadTabelError), this);
		parser.addListener(ConifgParserEventType.TsNotMatch, () => SDKMgr.Ins.nodeRecord(ReportType.ParseConfigTsNotMatch), this);
		parser.addListener(ConifgParserEventType.Complete, () => SDKMgr.Ins.nodeRecord(ReportType.ParseConfigComplete), this);

		LoginMgr.Ins.loginStageType = LoginStageType.ConfigParsing;
		// parser.writeBinaryData(reader, this.parserConfigDoneHandler.bind(this, asset), 800000, 500000);
		parser.writeBinaryDataWhenRead(reader);
		this.parserConfigDoneHandler(asset);
		// if (parser.writeBinaryDataImmediately(reader)) {
		// 	this.parserConfigDoneHandler(asset);
		// }
	}

	private _getLoginGameCommonInfoRetryTime: number = 3;

	/**
	 * @description: 解析配置文件结束
	 */
	private parserConfigDoneHandler(asset: cc.Asset) {
		console.log("解析config结束", DateUtils.getNowDateString());
		SDKMgr.Ins.nodeRecord(ReportType.ParseConfigDone);
		resource.ResourceManager.sInstance.uncacheAsset(asset);
		LoginMgr.Ins.loginStageType = LoginStageType.GetGameData;

		this._parseConfigDone = true
		// 允许SocketMgr开始处理响应
		SocketMgr.Ins.isHookMsg = false;

		// 协议超时
		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
		SocketMgr.Ins.addListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);

		// 拉取基础数据
		this._getLoginGameCommonInfoRetryTime = 3;
		this.getLoginGameCommonInfo();
	}

	private getLoginGameCommonInfo() {
		if (!SocketMgr.Ins.isConnecting()) {
			// socket断了
			SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
			LoginMgr.Ins.loginStageType = LoginStageType.GetGameDataSocketFaild;
			return;
		}

		let c2s = new GetLoginGameCommonInfo_LoginGame_C2S();
		LoginGameProxy.Ins.GetLoginGameCommonInfoRequest(c2s, [this.startLogic.bind(this), "GetLoginGameCommonInfoRequest"]);
	}

	////////////////////////////////////////Socket回调////////////////////////////////////////////
	/**
	 * 请求超时
	 * @param target
	 * @param args
	 * @returns
	 */
	private onMsgTimeout(target: SocketMgr, args: [[Function, string]]) {
		if (!args || !args[0] || args[0][1] != "GetLoginGameCommonInfoRequest") {
			return;
		}

		if (this._getLoginGameCommonInfoRetryTime > 0) {
			this._getLoginGameCommonInfoRetryTime--;
			this.getLoginGameCommonInfo();
		} else {
			SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);
			LoginMgr.Ins.loginStageType = LoginStageType.GetGameDataTimeout;
		}
	}

	/////////////////////////////////////////事件注册////////////////////////////////////////////

	private addEvent() {
		//PHP事件
		AgentMgr.Ins.addListener(AgentEventType.LoginPhpSuccess, this.phpLoginSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.WaitServerOpen, this.waitServerOpenHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.GetLastLoginAccountInfoSuccess, this.getServerListSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.GetAllServerListSuccess, this._getAllServerListSuccessHandler, this);

		//PHP注册事件
		AgentMgr.Ins.addListener(AgentEventType.RegisterSuccess, this.registerSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.RegisterFaild, this.registerFailedHandler, this);

		//服务器列表事件
		AgentMgr.Ins.addListener(AgentEventType.GetServerListFaild, this.getServerFailHandler, this);

		//登录服登陆
		AgentMgr.Ins.addListener(AgentEventType.LoginLoginSuccess, this.loginloginSuccessHandler, this);

		//游戏服登陆
		AgentMgr.Ins.addListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);

		// ui事件
		UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDoneHandler, this);

		// agent拉取成功
		AgentMgr.Ins.addListener(AgentEventType.AgentConfigAllLoadDone, this._agentConfigAllLoadDoneHander, this);

		// 马甲游戏结束，进入游戏，马甲包才会有此流程
		LoginMgr.Ins.addListener(LoginMgrEventType.EnterMainGame, this._enterMainGameView, this);
	}

	private removeEvent() {
		//PHP事件
		AgentMgr.Ins.removeListener(AgentEventType.LoginPhpSuccess, this.phpLoginSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.WaitServerOpen, this.waitServerOpenHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.GetLastLoginAccountInfoSuccess, this.getServerListSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.GetAllServerListSuccess, this._getAllServerListSuccessHandler, this);

		//PHP注册事件
		AgentMgr.Ins.removeListener(AgentEventType.RegisterSuccess, this.registerSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.RegisterFaild, this.registerFailedHandler, this);

		//服务器列表事件
		AgentMgr.Ins.removeListener(AgentEventType.GetServerListFaild, this.getServerFailHandler, this);

		//登录服登陆
		AgentMgr.Ins.removeListener(AgentEventType.LoginLoginSuccess, this.loginloginSuccessHandler, this);

		//游戏服登陆
		AgentMgr.Ins.removeListener(AgentEventType.LoginGameSuccess, this.connectGameServerSuccessHandler, this);

		// 协议超时
		SocketMgr.Ins.removeListener(SocketEventType.MsgTimeout, this.onMsgTimeout, this);

		// ui事件
		UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDoneHandler, this);

		// agent拉取成功
		AgentMgr.Ins.removeListener(AgentEventType.AgentConfigAllLoadDone, this._agentConfigAllLoadDoneHander, this);

		// 马甲游戏结束，进入游戏，马甲包才会有此流程
		LoginMgr.Ins.removeListener(LoginMgrEventType.EnterMainGame, this._enterMainGameView, this);
	}

	/////////////////////////////////////////////////////////////////////////////
}
