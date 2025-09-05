import { AgentConfig, HostType } from "../../AgentConfig";
import { PreloadConfigParser } from "../../config/PreloadConfigParser";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Listener } from "../../extension/eventListener/Listener";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { LogMgr } from "../../extension/log/LogMgr";
import { SocketStatusType } from "../../extension/socket/types/SocketStatusType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GuildModule } from "../../module/guild/GuildModule";
import { HangUpModule } from "../../module/hangup/HangUpModule";
import { LoginMgr } from "../../module/login/LoginMgr";
import { LoginStageType } from "../../module/login/types/LoginStageType";
import { ForceUpdateView } from "../../module/net/ForceUpdatePanel";
import { PlayerModule } from "../../module/player/PlayerModule";
import { SummonerModule } from "../../module/summoner/SummonerModule";
import { WalletModule } from "../../module/wallet/WalletModule";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { AgentMgr } from "../agent/AgentMgr";
import { CLIENT_TYPE, LOGIN_ERROR_STATUS, PerformType } from "../constant/ClientEnum";
import { GameHttp } from "../http/GameHttp";
import { TimerManager } from "../manager/TimerManager";
import { UIMgr } from "../manager/UIMgr";
import { UserCacheMgr } from "../userCache/UserCacheMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { GameReportConfig, ReportLimit, ReportType } from "./enum/ReportTypeEnum";
import { SDKMgrEvents } from "./SDKMgrEvents";
import { BaseSDK } from "./sdks/BaseSDK";
import { H5Sdk } from "./sdks/H5Sdk";
import { ISdkContext } from "./sdks/ISdkContext";
import { NativeSdk } from "./sdks/NativeSdk";
import { QqzonesSdk } from "./sdks/QqzonesSdk";
import { CmdType } from "./sdks/SdkInterface";
import { WechatXYXSdk } from "./sdks/WechatXYXSdk";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { RechargeModule } from "../../module/recharge/RechargeMoudle";
import { RechargeMgr } from "../../module/recharge/RechargeMgr";


@RefClass
export class SDKMgr extends Listener<SDKMgrEvents, SDKMgr> implements ISdkContext {
	public static _platform_nodeTable: any;
	private performConfig: any = {};
	public needNodeRecrod = false;
	private gIAPRate: number = 1;
	private gIAPSuffix: string = "元";
	private gIAPIcon: string = "";

	/**已上报错误记录 */
	private _reportedErrorMap = {};

	//sdk返回要关掉充值
	public blockRechargeFromThirdSdk = false
	//下单额外参数
	public getOrderExt = {}

	// 手动审核服测试开关
	public isShenHeServer = false;

	// sdk初始化透传参数
	public sdkInitExt = "";

	private static _ins: SDKMgr;
	public static get Ins(): SDKMgr {
		if (this._ins == null) {
			this._ins = new SDKMgr();
			this._ins.init();
		}
		return this._ins;
	}

	private readonly NodeRecordCacheStr = "NodeRecordCacheStr";
	/**打点数据记录 */
	private _nodeRecordMap: Dictionary<number, boolean>;
	private get nodeRecordMap() {
		if (!this._nodeRecordMap) {
			let cache = UserCacheMgr.Ins.getData(this.NodeRecordCacheStr) as Dictionary<number, boolean>;
			if (cache) {
				this._nodeRecordMap = cache;
			} else {
				this._nodeRecordMap = new Dictionary<number, boolean>();
			}
		}
		return this._nodeRecordMap;
	}
	private _nodeRecordMapUnLogin: Dictionary<number, boolean>;
	private get nodeRecordMapUnLogin() {
		if (!this._nodeRecordMapUnLogin) {
			let cache = UserCacheMgr.Ins.getGlobalData(this.NodeRecordCacheStr) as Dictionary<number, boolean>;
			if (cache) {
				this._nodeRecordMapUnLogin = cache;
			} else {
				this._nodeRecordMapUnLogin = new Dictionary<number, boolean>();
			}
		}
		return this._nodeRecordMapUnLogin;
	}

	private init() { }

	private _sdk: BaseSDK;
	get sdk() {
		if (!this._sdk) {
			switch (AgentConfig.Ins.clientType) {
				case CLIENT_TYPE.H5:
					this._sdk = new H5Sdk();
					break;
				case CLIENT_TYPE.Native:
					this._sdk = new NativeSdk();
					break;
				case CLIENT_TYPE.Xyx:
					this._sdk = new WechatXYXSdk();
					break;
				case CLIENT_TYPE.Qqzone:
					this._sdk = new QqzonesSdk();
					break;
				case CLIENT_TYPE.Android:
					this._sdk = new NativeSdk();
					break;
				case CLIENT_TYPE.iOS:
					this._sdk = new NativeSdk();
					break;
				default:
					this._sdk = new BaseSDK();
					break;
			}
		}
		return this._sdk;
	}
	set sdk(value) {
		this._sdk = value;
	}

	private _sdkInitCB;

	public sdkInit(cb) {
		console.log("初始化SDK");
		this._sdkInitCB = cb;
		this.sdk.init(this);
	}

	private _loginRetryTimes: number = 3;

	jscb(method: string, jsonData: any) {
		if (method) {
			if (method == "loginCB") {
				if (jsonData.err) {
					if (jsonData.errStatus == LOGIN_ERROR_STATUS.Cancel) {
						//玩家取消了 不用重试
						this._loginRetryTimes = 0
						jsonData.errMsg = "玩家取消登录"
					}

					//登录失败
					if (this._loginRetryTimes > 0) {
						this._loginRetryTimes--;
						LogMgr.logError("sdk失败，再次请求登录");
						SDKMgr.Ins.sdk.login();
					} else {
						this._loginRetryTimes = 3;
						LoginMgr.Ins.loginStageType = LoginStageType.LoadingSdkFaild;
						this.dispatchEvent(SDKMgrEvents.SdkLoginFaild, jsonData.errMsg);
					}
					return;
				}
				this._loginRetryTimes = 3;
				AgentMgr.Ins.loginStatus = SocketStatusType.SDK_LOGIN_SUCCESS;
				this.dispatchEvent(SDKMgrEvents.LoginCB, jsonData);
			} else if (method == "buyCB") {
				this.dispatchEvent(SDKMgrEvents.PayCB, jsonData);
			} else if (method == "logoutCB") {
				this.dispatchEvent(SDKMgrEvents.LogoutCB, jsonData);
			} else if (method == "initCB") {
				console.log("初始化SDK完成");
				if (this._sdkInitCB) {
					let cb = this._sdkInitCB;
					this._sdkInitCB = undefined;
					if (cb) {
						cb();
					}
				}
				this.sdkInitExt = jsonData.ext;
				this.dispatchEvent(SDKMgrEvents.InitCB);
			} else if (method == "onXyxStatusCB") {
				this.dispatchEvent(SDKMgrEvents.XYXCB, jsonData);
			} else if (method == "Ads") {
				SDKMgr.Ins.dispatchEvent(SDKMgrEvents.AdWatchDone, jsonData)
			} else if (method == "buySSCB") {
				// 审核服充值回调
				if (jsonData.err == 0) {
					RechargeMgr.Ins.testBuy();
				}else{
					RechargeModule.Ins.purchaseInfo = undefined;
				}
			}

		}
	}

	/**处理当前渠道对应的表现类型 */
	/**
	 * 处理当前渠道对应的表现类型
	 * @param type 枚举
	 * @param out 默认值（拿不到数据时返回默认值）
	 * @returns
	 */
	public getPerformConfig(type: number, out: any) {
		if (type == PerformType.isShenhe) {
			if (this.isShenHeServer) return this.isShenHeServer;
		}

		if (type != PerformType.BlockRecharge && this.performConfig[type] != undefined) return this.performConfig[type];

		let ret = false;
		let checkConfig = AgentConfig.Ins.checkConfig;
		let needGetValueByOs = [PerformType.FrameRate, PerformType.IosUrlRecharge]
		if (checkConfig) {
			if (type == PerformType.BlockRecharge) {
				let rechargeConfig = checkConfig[PerformType[type]];
				if (rechargeConfig) {
					let osCode = SDKMgr.Ins.sdk.getOsCode()
					if (rechargeConfig[osCode] != undefined) {
						ret = rechargeConfig[osCode];
					}
				}
				if (this.blockRechargeFromThirdSdk) {
					ret = true
				}
			} else if (needGetValueByOs.indexOf(type) >= 0) {
				ret = this._getPerformByOsCode(type, out)
			} else {
				ret = checkConfig[PerformType[type]];
			}
		}

		if (ret === undefined || ret === false) {
			ret = out;
		}

		this.performConfig[type] = ret;

		return ret;
	}

	private _getPerformByOsCode(type: number, out: any) {
		let ret = undefined;
		let checkConfig = AgentConfig.Ins.checkConfig;
		let config = checkConfig[PerformType[type]];
		if (!config) return undefined
		let osCode = SDKMgr.Ins.sdk.getOsCode()
		if (config[osCode] != undefined) {
			ret = config[osCode];
		}
		if (ret === undefined || ret === false) {
			ret = out;
		}
		return ret
	}

	/**
	 * @description: 通过配置屏蔽某些模块的入口
	 * @param {number} moduleId
	 * @return {boolean} boolean
	 */
	public isModuleBlock(moduleId: number): boolean {
		let config = this.getPerformConfig(PerformType.BlockModules, []);
		return config.indexOf(moduleId) >= 0;
	}

	public clearCache() {
		this.performConfig = {};
	}

	public get globalIAPRate(): number {
		// if (this.gIAPRate == undefined) {
		//     // if (Utils.agentConfig.other && Utils.agentConfig.other.gIAPRate) {
		//         // this.gIAPRate = Number(Utils.agentConfig.other.gIAPRate)
		//     // } else {
		//         this.gIAPRate = 1
		//     // }
		// }
		return this.gIAPRate;
	}

	public get globalIAPSuffixLen() {
		return this.gIAPSuffix.length;
	}

	public get globalIAPSuffix() {
		// if (this.gIAPSuffix == undefined) {
		//     // if (Utils.agentConfig.other && Utils.agentConfig.other.gIAPSuffix) {
		//         // this.gIAPSuffix = Utils.agentConfig.other.gIAPSuffix
		//     // } else {
		//         this.gIAPSuffix = "元"
		//     // }
		// }
		return i18n(this.gIAPSuffix);
	}

	public get globalIAPIcon(): string {
		// if (this.gIAPIcon == undefined) {
		//     // if (Utils.agentConfig.other && Utils.agentConfig.other.gIAPIcon) {
		//         // this.gIAPIcon = Utils.agentConfig.other.gIAPIcon
		//     // } else {
		//         this.gIAPIcon = ""
		//     // }
		// }
		return this.gIAPIcon;
	}

	public get isCloseIAPByAgent() {
		// return getUrlKV()['isCheckingRecharge'] == true
		return false;
	}

	public SaveOpenContextData(oldName: string = "") {
		if (!PlayerModule.Ins.playerInfo || !HangUpModule.Ins.challengeInfo) return;

		this.sdk.cmd({
			type: CmdType.SaveOpenContextData,
			// sid: AgentMgr.Ins.selectServer.area,
			// s_name: AgentMgr.Ins.selectServer.s_name,
			role_id: PlayerModule.Ins.playerInfo.playerId,
			role_name: PlayerModule.Ins.playerInfo.name,
			role_level: PlayerModule.Ins.playerInfo.level,
			// party_name: GuildModule.Ins.playerGuildDetail?.guild?.name || "",
			// vip_level: this._playerVip.vipLevel || 0,
			fightCap: PlayerModule.Ins.playerInfo.fightCap,
			hangUpId: HangUpModule.Ins.challengeInfo.sectionId,
			extra: oldName,
		});
	}

	public clear(): void {
		this._nodeRecordMap = undefined;
	}

	/**数据打点接口 */
	public nodeRecord(type: ReportType, extData?: any): void {
		this._sdkReport(type, extData);
		this._homeReport(type, extData);
	}

	/**sdk数据上报 */
	private _sdkReport(type: ReportType, extData?: any): void {
		let config = GameReportConfig[type];
		if (!config) return;
		if (config.reportLimit == ReportLimit.OnlyHome) return;
		if(this.getPerformConfig(PerformType.isShenhe, false)) return;
		let playerInfo = PlayerModule.Ins.playerInfo;
		let rolePayTotal = PlayerModule.Ins.playerVip.rechargeInfo.totalMoney
		let level = SummonerModule.Ins.info?.level;
		let money = WalletModule.Ins.getCurrency(EPropertyType_Property_Enum.EPropertyTypeDiamond);
		let roleCreateDt = 0;
		if (AgentMgr.Ins.loginR) {
			roleCreateDt = AgentMgr.Ins.loginR?.role?.createDt || 0
		}
		let onLineTime = 0
		if (AgentMgr.Ins.loginTime) {
			onLineTime = TimerManager.Ins.getServerTime() - AgentMgr.Ins.loginTime
			if (onLineTime < 0) onLineTime = 0
		}
		let role_name = "";
		if (playerInfo?.name) {
			role_name = playerInfo.name;
		}
		if (role_name == "" && AgentMgr.Ins.loginR?.role?.name) {
			role_name = AgentMgr.Ins.loginR.role.name;
		}
		let role_id = 0;
		if (playerInfo?.playerId) {
			role_id = playerInfo.playerId;
		}
		if (role_id == 0 && AgentMgr.Ins.loginR?.role?.playerId) {
			role_id = AgentMgr.Ins.loginR.role.playerId;
		}

		this.sdk.gameReport({
			// @ts-ignore 这里可以把枚举类型转换为对应枚举字符串
			type: ReportType[type],
			data: {
				sid: AgentMgr.Ins.selectServer?.area || 0,
				s_name: AgentMgr.Ins.selectServer?.s_name || "",
				role_id: role_id,
				role_name: role_name,
				role_fightCap: playerInfo?.fightCap || 0,
				role_level: level || playerInfo?.level || 0,
				party_name: GuildModule.Ins.playerGuildDetail?.guild?.name || "",
				vip_level: PlayerModule.Ins.playerVip?.vipLevel || 0,
				money: money,
				rolePayTotal: rolePayTotal,
				roleCreateDt: roleCreateDt,
				roleOnlineTime: onLineTime,
				roleMap: HangUpModule.Ins.challengeInfo?.sectionId || 0,
				account: AgentMgr.Ins.account,
				extra: extData ?? "",
			},
		});
	}

	private _hasPlayerIdMinType = ReportType.RequireConnectGameServer;
	/**自家数据上报 */
	private _homeReport(type: ReportType, extData?: any): void {
		if (this.getPerformConfig(PerformType.StopHomeReport, 0)) return;
		let config = GameReportConfig[type];
		if (!config) return;
		if (config.reportLimit == ReportLimit.OnlySdk) return;

		let realType = type;
		let realDesc = config.desc;
		let ext = {}
		if (type == ReportType.ChallengeSucc) {
			// 挑战第10关开始需特殊处理，section字段传当前关卡
			let sectionId: number = extData.section - 1;
			if (sectionId <= 0) return;

			// 离线挂机可能一次跳很多关，这里要特殊处理下
			let step = 10;
			let base = Math.floor(sectionId / step);
			if (base > 0) {
				let gap = 100;
				realType = (ReportType.ChallengeSucc / gap + base - 1) * gap;
				realDesc = i18n`"挑战第${base * step}关胜利`;
			} else {
				return;
			}
		}
		if (type >= ReportType.RequestAds && type <= ReportType.AdsEnumEnd) {
			ext = { ads_type: extData.ads_type }
		}

		if (type >= ReportType.RequestAds && type <= ReportType.AdsEnumEnd) {
			//这个要重复打点
		} else {
			if (this._checkHomeReportCache(realType)) return;
		}

		if (DeviceUtils.Ins.IsXyx && !AgentMgr.Ins.account) {
			this.log("小游戏登录前不打点", realType, realDesc);
			return;
		}

		let deviceId = SDKMgr.Ins.sdk.getDeviceId();
		let playerInfo = PlayerModule.Ins.playerInfo;
		let level = SummonerModule.Ins.info?.level;

		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "record_log");
		argsDic.add("node", realType.toString());
		argsDic.add("nodeDesc", realDesc);
		argsDic.add("deviceId", deviceId);
		argsDic.add("account", AgentMgr.Ins.account || '');
		argsDic.add(AgentMgr.ptIdKey, AgentConfig.Ins.PtId);
		argsDic.add('sid', AgentMgr.Ins.selectServer?.area || '');
		argsDic.add('s_name', AgentMgr.Ins.selectServer?.s_name || '');
		argsDic.add('role_id', (playerInfo?.playerId || AgentMgr.Ins.loginR?.role?.playerId || 0).toString());
		argsDic.add('role_name', playerInfo?.name || "");
		argsDic.add('role_level', (level || playerInfo?.level || 0).toString());
		argsDic.add('party_name', GuildModule.Ins.playerGuildDetail?.guild?.name || "");
		argsDic.add('vip_level', (PlayerModule.Ins.playerVip.vipLevel || 0).toString());
		argsDic.add('ext', JSON.stringify(ext));

		this.log("上报数据：", realType, realDesc, argsDic);
		GameHttp.get(
			HostType.Center,
			argsDic,
			(err, context, args) => {
				if (err) {
					this.logError("homeReport上报数据失败");
					return;
				}
				this._saveHomeReportCache(realType);
			},
			false
		);
	}

	private _checkHomeReportCache(type: ReportType): boolean {
		return type >= this._hasPlayerIdMinType ? this.nodeRecordMap.contains(type) : this.nodeRecordMapUnLogin.contains(type);
	}

	private _saveHomeReportCache(type: ReportType): void {
		if (type >= this._hasPlayerIdMinType) {
			this.nodeRecordMap.add(type, true);
			UserCacheMgr.Ins.saveData(this.NodeRecordCacheStr, this.nodeRecordMap);
		} else {
			this.nodeRecordMapUnLogin.add(type, true);
			UserCacheMgr.Ins.saveGlobalData(this.NodeRecordCacheStr, this.nodeRecordMapUnLogin);
		}
	}

	/**开始监控报错 */
	public startWatchError(): void {
		this.sdk.startWatchError(this._errorReport.bind(this));
	}

	/**错误上报接口 */
	private _errorReport(message: string, source: string, lineno: number, colno: number, errorStack: string): void {
		if (this.getPerformConfig(PerformType.LogOpen, 0) == 1) return;

		let key = `${message.toString()}_${source}`;
		if (this._reportedErrorMap[key]) return;
		this._reportedErrorMap[key] = true;

		console.log("错误信息：", message);
		console.log("出错文件：", source);
		console.log("出错行号：", lineno);
		console.log("出错列号：", colno);
		console.log("错误堆栈：", errorStack);

		let t = {
			errorMessage: message,
			scriptURI: source,
			lineNumber: lineno,
			columnNumber: colno,
			errorObj: errorStack?.toString() || "",
		};

		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "get_error");
		argsDic.add("username", AgentMgr.Ins.account || i18n(""));
		argsDic.add("user_agent", window.navigator.userAgent);
		argsDic.add("browser_id", DeviceUtils.Ins.getBrowser() || '');
		argsDic.add("version_time", `${AgentConfig.Ins.packageVer}_${AgentConfig.Ins.jsVer}_${PreloadConfigParser.version}`);
		argsDic.add("agent_name", AgentConfig.Ins.agent?.AgentName || "");
		argsDic.add("last_events", UIMgr.Ins.getTopView(UILayerType.View)?.name || '');
		argsDic.add("name", PlayerModule.Ins.playerInfo?.name || "");
		argsDic.add("detail", JSON.stringify(t));

		GameHttp.get(
			HostType.Center,
			argsDic,
			(err, context, args) => {
				if (err) {
					this.logError("上报错误数据失败");
					return;
				}
				console.warn("上报错误结果", context);
			}
		);

		// // SDK自定义处理
		// Utils.SDKMgr.onCustomError(t)
	}


	public customReportError(message: string, stack: string) {
		this._errorReport(message, undefined, undefined, undefined, stack);
	}

	public onVersionUpdate() {
		UIMgr.Ins.open(ForceUpdateView, UILayerType.View)
	}

}
