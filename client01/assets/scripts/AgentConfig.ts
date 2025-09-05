import { AgentEventType } from "./core/agent/AgentEventType";
import { AgentMgr } from "./core/agent/AgentMgr";
import { BattleEffectPool } from "./core/behavior_tree/componets/effect/BattleEffectPool";
import { PerformType } from "./core/constant/ClientEnum";
import { GameHttp } from "./core/http/GameHttp";
import { GameMgr } from "./core/manager/GameMgr";
import { HotUpdateMgr } from "./core/manager/HotUpdateMgr/HotUpdateMgr";
import { UIMgr } from "./core/manager/UIMgr";
import { NodeObjectFactory } from "./core/pool/NodeObjectFactory";
import { SDKMgr } from "./core/utils/SDKMgr";
import { Dictionary } from "./extension/basecore/Dictionary";
import { RefClass } from "./extension/basecore/RefDecorator";
import { HttpMgr } from "./extension/http/HttpMgr";
import { LanguageType } from "./extension/language/LanguageType";
import { ModuleMgr } from "./extension/module/ModuleMgr";
import { resource } from "./extension/resources/ResourceManager";
import { TimeMgr } from "./extension/time/TimeMgr";
import { ClassUtils } from "./extension/utils/ClassUtils";
import { DeviceUtils } from "./extension/utils/DeviceUtils";
import { UILayerType } from "./extension/view/types/UILayerType";
import { BattleMgr } from "./module/battle/BattleMgr";
import { CommonModule } from "./module/common/CommonModule";
import { GMModule } from "./module/gm/GMModule";
import { GuideModule } from "./module/guide/GuideModule";
import { HotUpdateView } from "./module/hotUpdate/HotUpdateView";
import { LoginMgr } from "./module/login/LoginMgr";
import { IMaintainedTipsDialogView, MaintainedTipsDialogView } from "./module/login/MaintainedTipsDialogView";
import { LoginStageType } from "./module/login/types/LoginStageType";
import { NoticeMgr } from "./module/notice/NoticeMgr";

export enum HostType {
	Center = 0,
	GetServer = 1,
	Login = 2,
	Register = 3,
	Recharge = 4,
	ExchangeCode = 5,
	Resource = 6,
	GameCenter = 7,
}

@RefClass
export class AgentConfig {
	private static _Ins: AgentConfig;
	public static get Ins(): AgentConfig {
		if (this._Ins == null) {
			this._Ins = new AgentConfig();
			this._Ins._initLocalAgent();
		}
		return this._Ins;
	}

	private allHost = {};

	private _getAgentCode: string = "";
	/**
	 * @description: 拉取agent的code 没配则用agentCode
	 */
	public get getAgentCode() {
		return this._getAgentCode || this.AGENT_CODE;
	}

	private _jsVer: string = "";
	/**
	 * @description:  代码版本号
	 */
	public get jsVer() {
		return this._jsVer;
	}

	private _resourceVer: string = "";
	/**
	 * @description:  资源版本号
	 */
	public get resourceVer() {
		return this._resourceVer;
	}

	private _configVer: string = "";
	/**
	 * @description:  配置版本号
	 */
	public get configVer() {
		return this._configVer;
	}

	private _PtId: string = "";
	/**
	 * @description: 专服id
	 */
	public get PtId() {
		return this._PtId;
	}
	/**
	 * @description: 专服id
	 */
	public set PtId(id: string) {
		this._PtId = id;
	}

	private _packageVer: string = "";
	/**
	 * @description:  包本号
	 */
	public get packageVer() {
		return this._packageVer;
	}

	private _language: LanguageType = LanguageType.Chinese;
	/**
	 * @description:  包本号
	 */
	public get language() {
		return this._language;
	}

	public AGENT_CODE: string = "";
	public SubPlatform: string = "";
	public DEBUG_MODEL: boolean = true;

	public useThirdSystem: boolean = false;
	public clientType: number = 0;
	public loginChannelType: number = 0;
	public checkConfig = {};

	_agent: any = undefined;

	get agent() {
		return this._agent;
	}

	private _loadAgentSucc: boolean = false;
	public get loadAgentSucc() {
		return this._loadAgentSucc;
	}

	private _initLocalAgent(): void {
		if ((<any>window).agent) {
			let json = (<any>window).agent;
			this._agent = json;

			this.checkConfig = json.checkConfig || {};
			this.useThirdSystem = json.useThirdSystem || false;
			this.clientType = json.clientType || 0;
			this.loginChannelType = json.loginChannelType || 0;
			this._PtId = json.PtId + "" || "1";

			AgentMgr.Ins.project = json.project || "";

			this.allHost[HostType.Center] = json.HttpSerever;

			this.SubPlatform = json.subPlatform || "";
			this.AGENT_CODE = json.AgentCode;
			this._getAgentCode = json.getAgentCode || "";
			this._packageVer = this._agent["version"];
			if (json["JSVer"] && json["JSVer"] != "") {
				this._jsVer = json["JSVer"];
			}
			if (json["resourceVer"] && json["resourceVer"] != "") {
				this._resourceVer = json["resourceVer"];
			}
			if (json["language"] && json["language"] != "") {
				this._language = json["language"];
			}

			if (AgentConfig.Ins.getHost(HostType.Center).search(/https/) >= 0) {
				HttpMgr.Ins.isHttps = true;
			} else if (document && document.location && document.location.protocol) {
				HttpMgr.Ins.isHttps = document.location.protocol == "https:" ? true : false;
			} else {
				HttpMgr.Ins.isHttps = false;
			}
		}
	}

	public init() {
		this._loadAgentSucc = false;
		//配置加载
		if ((<any>window).agent) {
			this._initLocalAgent();
			console.log("请求版本号", this.allHost[HostType.Center], this.AGENT_CODE, this._agent.version);

			if ((<any>window).remoAgent) {
				//请求过了 不再请求
				this.onLoadCheckConfigRemoDone(undefined, (<any>window).remoAgent);
			} else {
				this.loadCheckConfig();
			}
		} else {
			console.log("没有外部agent");
		}
	}

	private _loadAgentCfgTryTimes: number = 3;

	private loadCheckConfig() {
		this._loadAgentCfgTryTimes = 3;
		this.loadCheckConfigRemo();
	}

	private loadCheckConfigRemo() {
		let args = new Dictionary<string, string>();
		args.setValue("action", "get_versionInfoApi");
		args.setValue("platform", this.getAgentCode);
		args.setValue("device", DeviceUtils.Ins.getDeviceName());
		args.setValue("code", this._jsVer || "0");
		args.setValue("pt_id", this._PtId || "0");
		//这时候还没有md5的库 不算sign了（直接调会sign错误）
		//let host = this.allHost[HostType.Center].replace("game_api", "get_versionInfoApi");
		//HttpMgr.Ins.get(host, this.onLoadCheckConfigRemoDone.bind(this), args);
		//HttpMgr.Ins.post(this.allHost[HostType.Center], this.onLoadCheckConfigRemoDone.bind(this), args);
		GameHttp.get(HostType.Center, args, this.onLoadCheckConfigRemoDone.bind(this), false)
	}

	private onLoadCheckConfigRemoDone(err: any, jsonStr: string) {
		// 清除checking缓存
		SDKMgr.Ins.clearCache();

		let data = null;
		if (typeof jsonStr == "string") {
			data = JSON.parse(jsonStr);
		} else {
			data = jsonStr;
		}

		if (err || !data || !data.data || data.data.length == 0) {
			console.log("获取agentConfig失败", data);
			if (this._loadAgentCfgTryTimes > 0) {
				this._loadAgentCfgTryTimes--;
				console.log("再次请求 agentConfig");
				this.loadCheckConfigRemo();
			} else {
				LoginMgr.Ins.loginStageType = LoginStageType.LoadAgentConfigFaild;
			}
			return;
		}

		console.log("agentremo", data);
		let agent = data.data;

		try {
			let checkConfig = JSON.parse(agent.checkConfig);
			for (let index in checkConfig) {
				let item = checkConfig[index] as string;
				let quotationIndex = item.indexOf(":")
				if (quotationIndex >= 0) {
					let key = item.slice(0, quotationIndex)
					let value = item.slice(quotationIndex + 1)

					if (value[0] == "[" || value[0] == "{") {
						this.checkConfig[key] = JSON.parse(value);
					} else {
						let t = parseInt(value);
						if (Number.isNaN(t)) {
							this.checkConfig[key] = value;
						} else {
							this.checkConfig[key] = t;
						}
					}
				} else {
					console.error("解析后台配置失败", item)
				}
			}
		} catch (e) {
			console.error("checkConfig解析失败", e);
		}

		//代码版本号写在包里的 原生H5小游戏都不需要从后台获取代码版本号

		// cb_ios与taptap混服特殊操作
		if (this.AGENT_CODE == "cb_ios") {
			this.AGENT_CODE = "taptap";
			//@ts-ignore
			AgentMgr.Ins._platform = this.AGENT_CODE;
			this.SubPlatform = "cb_ios";
			//@ts-ignore
			AgentMgr.Ins._subPlatform = this.SubPlatform;
		}

		if (agent["JSVer"] && agent["JSVer"] != "") {
			//历史原因这个字段其实代表资源版本号
			this._resourceVer = agent["JSVer"];
		}
		if (agent["configVer"] && agent["configVer"] != "" && agent["configVer"] != "-1" && agent["configVer"] != -1) {
			this._configVer = agent["configVer"];
		}

		// 修改PtId
		if (agent["pt_id"] && agent["pt_id"] != "" && agent["pt_id"] != 0 && agent["pt_id"] != "0") {
			this.PtId = agent["pt_id"];
		}

		this.initHost(agent);

		this._loadAgentSucc = true;

		this.initDebug();

		//log处理
		if (SDKMgr.Ins.getPerformConfig(PerformType.LogOpen, 0) == 1) {
			//
		} else {
			//屏蔽log
			console.log = function () { };
			// console.warn = function () { };
		}

		// 重新初始化拓展资源地址
		if (window.jsb && !DeviceUtils.Ins.IsXyx){
			let server = AgentConfig.Ins.getHost(HostType.Resource);
			aswallow.extAssetMgr.init(server, "ext-res", `version_${this._resourceVer}.json`);
		}
		
		let isShenHe = SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, 0);
		// 初始化SDK
		SDKMgr.Ins.sdkInit(()=>{
			if (window.jsb && !DeviceUtils.Ins.IsXyx && !isShenHe && this._resourceVer && HotUpdateMgr.Ins.checkUpdate(this._resourceVer)) {
				let goUpdate = () => {
					if (cc.sys.getNetworkType() == cc.sys.NetworkType.WWAN) {
						let viewData: IMaintainedTipsDialogView = {
							tipStr: i18n("非wifi网络，确定下载吗？"),
							isClickMaskerToClose: false,
							comfirmCB() {
								UIMgr.Ins.open(HotUpdateView, UILayerType.View);
							},
							cancelCB() {
								GameMgr.Ins.restart();
							},
						};
						UIMgr.Ins.open(MaintainedTipsDialogView, UILayerType.View, viewData);
					} else {
						UIMgr.Ins.open(HotUpdateView, UILayerType.View);
					}
				}
	
				if (AgentConfig.Ins.agent.isSmallPkg) {
					let storagePath = (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "hotUpdateDir";
					let hotDirProjectManifestPath = cc.path.join(storagePath, 'src', `exclude_bundle.${this._resourceVer}.json`)
					let localManifestPath: string;
					if (jsb.fileUtils.isFileExist(hotDirProjectManifestPath)) {
						// 热更目录
						localManifestPath = hotDirProjectManifestPath;
						console.log("exclude_bundle文件：", localManifestPath);
					} else {
						// 包内
						localManifestPath = cc.path.join('src', `exclude_bundle.${this._resourceVer}.json`);
						console.log("exclude_bundle包内文件：", localManifestPath);
					}
	
					let loadManifest = jsb.fileUtils.getStringFromFile(localManifestPath);
					if (loadManifest) {
						console.log("加载成功", loadManifest);
					}
	
					resource.ResourceManager.sInstance.bundleOutside = JSON.parse(loadManifest) || [];
					goUpdate();
				} else {
					goUpdate();
				}
	
			} else {
				if (AgentConfig.Ins.agent.isSmallPkg) {
					let storagePath = (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "hotUpdateDir";
					let hotDirProjectManifestPath = cc.path.join(storagePath, 'src', `exclude_bundle.${this._resourceVer}.json`)
					let localManifestPath: string;
					if (jsb.fileUtils.isFileExist(hotDirProjectManifestPath)) {
						// 热更目录
						localManifestPath = hotDirProjectManifestPath;
						console.log("exclude_bundle文件：", localManifestPath);
					} else {
						// 包内
						localManifestPath = cc.path.join('src', `exclude_bundle.${this._resourceVer}.json`);
						console.log("exclude_bundle包内文件：", localManifestPath);
					}
	
					let loadManifest = jsb.fileUtils.getStringFromFile(localManifestPath);
					if (loadManifest) {
						console.log("加载成功", loadManifest);
					}
	
					resource.ResourceManager.sInstance.bundleOutside = JSON.parse(loadManifest) || [];
					AgentMgr.Ins.dispatchEvent(AgentEventType.AgentConfigAllLoadDone, agent);
				} else {
					AgentMgr.Ins.dispatchEvent(AgentEventType.AgentConfigAllLoadDone, agent);
				}
			}
		})
	}

	public getCheckConfigRemote(){
		let args = new Dictionary<string, string>();
		args.setValue("action", "get_checkConfig");
		args.setValue("platform", this.getAgentCode);
		args.setValue("device", DeviceUtils.Ins.getDeviceName());
		args.setValue("code", this._jsVer || "0");
		args.setValue("pt_id", this._PtId || "0");
		args.setValue("ext", SDKMgr.Ins.sdkInitExt);
		GameHttp.get(HostType.Center, args, this.onLoadCheckConfigDone.bind(this), false)
	}

	private onLoadCheckConfigDone(err: any, jsonStr: string){
		let data = null;
		if (typeof jsonStr == "string") {
			data = JSON.parse(jsonStr);
		} else {
			data = jsonStr;
		}

		if (err || !data || !data.data || data.data.length == 0) {
			console.log("获取checkConfig失败", data);
			return;
		}

		console.log("checkConfig", data);
		let agent = data.data;

		try {
			let checkConfig = JSON.parse(agent.checkConfig);
			for (let index in checkConfig) {
				let item = checkConfig[index] as string;
				let quotationIndex = item.indexOf(":")
				if (quotationIndex >= 0) {
					let key = item.slice(0, quotationIndex)
					let value = item.slice(quotationIndex + 1)

					if (value[0] == "[" || value[0] == "{") {
						this.checkConfig[key] = JSON.parse(value);
					} else {
						let t = parseInt(value);
						if (Number.isNaN(t)) {
							this.checkConfig[key] = value;
						} else {
							this.checkConfig[key] = t;
						}
					}
				} else {
					console.error("解析后台配置失败", item)
				}
			}
		} catch (e) {
			console.error("checkConfig解析失败", e);
		}
	}
	

	private initHost(agent: any) {
		//通过切换后台切换审核服与正式服
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, 0)) {
			this.allHost[HostType.Center] = agent.http_server_shenhe;
			this.allHost[HostType.GetServer] = agent.http_server_shenhe;
			this.allHost[HostType.Login] = agent.http_server_shenhe;
			this.allHost[HostType.Recharge] = agent.http_server_shenhe; //未定 用统一的
			this.allHost[HostType.Register] = agent.http_server_shenhe; //未定 用统一的
			this.allHost[HostType.ExchangeCode] = agent.http_server_shenhe; //未定 用统一的
			this.allHost[HostType.GameCenter] = agent.http_server_shenhe; //未定 用统一的
		} else {
			this.allHost[HostType.Center] = agent.http_server;
			this.allHost[HostType.GetServer] = agent.http_server;
			this.allHost[HostType.Login] = agent.http_server;
			this.allHost[HostType.Recharge] = agent.http_server; //未定 用统一的
			this.allHost[HostType.Register] = agent.http_server; //未定 用统一的
			this.allHost[HostType.ExchangeCode] = agent.http_server; //未定 用统一的
			this.allHost[HostType.GameCenter] = agent.http_server; //未定 用统一的
		}

		this.allHost[HostType.Resource] = agent.res_host;
	}

	public getHost(type: HostType) {
		return this.allHost[type];
	}

	//强行登录 正常不会用
	public updateAgent(agent: any) {
		if (agent.http_server) {
			this.initHost(agent);
			this.allHost[HostType.Center] = agent.http_server;
		}
		this.AGENT_CODE = agent.agentCode;
		//@ts-ignore
		AgentMgr.Ins._platform = this.AGENT_CODE;
		if (agent.project) AgentMgr.Ins.project = agent.project;
		if (agent.PtId) this._PtId = agent.PtId;
		this.agent.skipSdk = 1;


		if (AgentConfig.Ins.getHost(HostType.Center).search(/https/) >= 0) {
			HttpMgr.Ins.isHttps = true;
		} else if (document && document.location && document.location.protocol) {
			HttpMgr.Ins.isHttps = document.location.protocol == "https:" ? true : false;
		} else {
			HttpMgr.Ins.isHttps = false;
		}

		AgentMgr.Ins.login(agent.account);
	}

	public checkJsVer() {
		let args = new Dictionary<string, string>();
		args.setValue("action", "get_versionInfoApi");
		args.setValue("platform", this.getAgentCode);
		args.setValue("code", this._jsVer || "0");
		args.setValue("pt_id", this._PtId || "0");

		GameHttp.get(HostType.Center, args, this._onCheckJsVerGet.bind(this));
	}

	private _onCheckJsVerGet(err: any, jsonStr: string) {
		let data = JSON.parse(jsonStr);
		let agent = data.data;
		let jsVer = agent["JSVer"];
		if (jsVer && jsVer != this._resourceVer) {
			SDKMgr.Ins.onVersionUpdate();
		}
	}

	public initDebug() {
		if (SDKMgr.Ins.getPerformConfig(PerformType.DebugOpen, 0)) {
			this.addDebug(ClassUtils.getClassName(CommonModule), CommonModule.Ins);
			this.addDebug(ClassUtils.getClassName(UIMgr), UIMgr.Ins);
			this.addDebug(ClassUtils.getClassName(NoticeMgr), NoticeMgr.Ins);
			this.addDebug(ClassUtils.getClassName(ModuleMgr), ModuleMgr.Ins);
			this.addDebug(ClassUtils.getClassName(TimeMgr), TimeMgr.Ins);
			this.addDebug(ClassUtils.getClassName(ClassUtils), ClassUtils);
			this.addDebug(ClassUtils.getClassName(BattleMgr), BattleMgr.Ins);
			this.addDebug(ClassUtils.getClassName(GMModule), GMModule.Ins);
			this.addDebug(ClassUtils.getClassName(GuideModule), GuideModule.Ins);
			this.addDebug(ClassUtils.getClassName(BattleEffectPool), BattleEffectPool.Ins);
			this.addDebug(ClassUtils.getClassName(NodeObjectFactory), NodeObjectFactory.Ins);
		}
	}

	private addDebug(name: string, fun: any) {
		(<any>window)[name] = fun;
	}
}

if (CC_DEBUG) {
	(<any>window).AgentConfig = AgentConfig;
}
