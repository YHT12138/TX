/**
 * @description:
 * @author: Zeros
 */

import { NNoticeLO } from "./config/NNoticeLO";
import { AgentMgr } from "./core/agent/AgentMgr";
import { SkillBTDataLoader } from "./core/behavior_tree/SkillBTDataLoader";
import { PerformType } from "./core/constant/ClientEnum";
import { GameMgr } from "./core/manager/GameMgr";
import { HotUpdateMgr } from "./core/manager/HotUpdateMgr/HotUpdateMgr";
import { UIMgr } from "./core/manager/UIMgr";
import { resource } from "./extension/resources/ResourceManager";
import { UserCacheMgr } from "./core/userCache/UserCacheMgr";
import { DeviceUtils } from "./extension/utils/DeviceUtils";
import { ReportType } from "./core/utils/enum/ReportTypeEnum";
import { ResPathUtils } from "./core/utils/ResPathUtils";
import { SDKMgr } from "./core/utils/SDKMgr";
import { UnlockMgr } from "./core/utils/UnlockMgr";
import { AudioMgr } from "./extension/audio/AudioMgr";
import { List } from "./extension/basecore/List";
import { ModuleMgr } from "./extension/module/ModuleMgr";
import { TimeMgr } from "./extension/time/TimeMgr";
import { UpdateMgr } from "./extension/update/UpdateMgr";
import { NodeUtils } from "./extension/utils/NodeUtils";
import { UIEventType } from "./extension/view/types/UIEventType";
import { UILayerType } from "./extension/view/types/UILayerType";
import { BattleMgr } from "./module/battle/BattleMgr";
import { CommonModule } from "./module/common/CommonModule";
import { AnnouncementPanel, AnnouncementPanelType } from "./module/common/view/AnnouncementPanel";
import { GMButton } from "./module/gm/GMButton";
import { GMModule } from "./module/gm/GMModule";
import { GuideModule } from "./module/guide/GuideModule";
import { LoginMgr } from "./module/login/LoginMgr";
import { PowerSavePanel } from "./module/login/PowerSavePanel";
import { LoginMgrEventType } from "./module/login/types/LoginMgrEventType";
import { BackGroundView } from "./module/main/BackGroundView";
import { MainView } from "./module/main/MainView";
import { PlayerModule } from "./module/player/PlayerModule";
import { RechargeMgr } from "./module/recharge/RechargeMgr";
import { SettingModule } from "./module/setting/SettingModule";
import { WalletModule } from "./module/wallet/WalletModule";
import { MODULE_Common_Enum } from "./proxy/proto/CommonProto";
import { GetLoginGameCommonInfoR_LoginGame_S2C } from "./proxy/proto/LoginGameProto";
import { MinGameFull } from "./module/min_game/MinGameFull";
import { SocketMgr } from "./extension/socket/SocketMgr";
import { SocketEventType } from "./extension/socket/types/SocketEventType";

const { ccclass } = cc._decorator;
@ccclass
export class Main extends cc.Component {
	private _width = 0;
	private _height = 0;
	private hasInit = false;
	private resizeing = false;

	private wxFirstSceneComponent: any;

	onLoad() {
		// (<any>window).remoAgent = { code: 1, data: { http_server: "http://192.168.6.130:8888/sy_api/game_api.php", http_server_shenhe: "http://192.168.6.130:8888/sy_api", res_host: "http://192.168.6.130:8888/x6_web/", checkConfig: '["CloseAutoLogin:0","Coupon:1","KefuInfoSwitch:1","KefuInfo0:qq,123","KefuInfo1:qq缇�,123456","LogOpen:1","AddResQuickly:1","DebugOpen:1"]', JSVer: "111" } };
		SDKMgr.Ins.nodeRecord(ReportType.InitGame);

		cc.debug.setDisplayStats(false);
		//   cc.game.setFrameRate(30);

		SDKMgr.Ins.startWatchError();

		// 开启动态合图
		// cc.macro.CLEANUP_IMAGE_CACHE = false;
		// cc.dynamicAtlasManager.enabled = true;

		cc.dynamicAtlasManager.enabled = false;
		if (CC_DEBUG) {
			cc.assetManager.force = false;
		} else {
			//强行加载预制 哪怕缺图
			cc.assetManager.force = true;
		}

		// 先初始化资源加载器
		if (CC_DEBUG) {
			resource.ResourceManager.sInstance.init(15, 1);
		} else {
			resource.ResourceManager.sInstance.init(60, 5);
		}
		// 再初始化外部资源加载器
		let JSVer = (<any>window).remoAgent?.data?.JSVer || ""
		if (window.jsb && !DeviceUtils.Ins.IsXyx) {
			// aswallow.extAssetMgr.init(null, "", `version_${HotUpdateMgr.Ins.curJsVer}.json`);
			// aswallow.extAssetMgr.init(null, "", `version.json`);
		} else if (DeviceUtils.Ins.IsXyx) {
			//打包出来的路径不是 build-ext-res mdzz
			aswallow.extAssetMgr.init(null, "remote/ext-res", `version.${JSVer}.json`);
		} else if (JSVer) {
			aswallow.extAssetMgr.init(cc.assetManager.downloader.remoteServerAddress || null, null, `version.${JSVer}.json`);
		} else {
			aswallow.extAssetMgr.init();
		}
		this.doHook();

        console.log("当前系统语言: " + cc.sys.language)
        console.log("当前语言Code: " + cc.sys.languageCode)

		let size = cc.view.getDesignResolutionSize();
		this._width = size.width;
		this._height = size.height;

		cc.game.on(cc.game.EVENT_HIDE, this._onHide, this);
		cc.game.on(cc.game.EVENT_SHOW, this._onShow, this);

		//这个也没必要移除
		if (!SocketMgr.Ins.hasListener(SocketEventType.ErrorMsg, this._onError, this)) {
			SocketMgr.Ins.addListener(SocketEventType.ErrorMsg, this._onError, this)
		}
	}

	start() {
		let needBg = this.setDesignResolutionSize();
		//创建View的根对象
		let viewRoot = new cc.Node();
		viewRoot.name = "ViewRoot";
		this.node.addChild(viewRoot);
		let viewWidget = NodeUtils.addWidget(viewRoot, 0, 0, 0, 0);
		viewWidget.updateAlignment();
		//适配方案下宽度必定是720
		if (CC_DEBUG) {
			UIMgr.Ins.init(viewRoot, ResPathUtils.ViewPrefabPath, this._width, viewRoot.height, 5);
		} else {
			UIMgr.Ins.init(viewRoot, ResPathUtils.ViewPrefabPath, this._width, viewRoot.height, 60);
		}

		// 根据适配方案判断是否需要背景图片
		if (CC_JSB) {
			if (needBg) {
				UIMgr.Ins.open(BackGroundView, UILayerType.SideCover);
			}
		} else if (DeviceUtils.Ins.IsXyx) {
			let canvasSize = cc.view.getCanvasSize();
			if (canvasSize.width / canvasSize.height > 720 / 1280) UIMgr.Ins.open(BackGroundView, UILayerType.SideCover);
		} else {
			let canvasSize = cc.view.getCanvasSize();
			if (canvasSize.width / canvasSize.height > 720 / 1280) UIMgr.Ins.open(BackGroundView, UILayerType.SideCover);
			this.setContainerSize();
		}
		// 点击特效界面
		// UIMgr.Ins.open(TouchEffectView, UILayerType.SideCover);


		//初始化系统配置信息
		SettingModule.Ins.loadCacheData();

		UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this.onLoginViewOpenDone, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.GetUserInfoSucceed, this.startLogic, this);

		//首屏渲染
		LoginMgr.Ins.start();
	}

	//屏幕适配方式
	setDesignResolutionSize() {
		let width = 720;
		let height = 1280;
		let canvasSize = cc.view.getFrameSize();
		if (canvasSize.width / canvasSize.height <= width / height) {
			cc.view.setDesignResolutionSize(width, height, cc.ResolutionPolicy.FIXED_WIDTH);
			return false;
		} else {
			cc.view.setDesignResolutionSize(width, height, cc.ResolutionPolicy.FIXED_HEIGHT);
			return true;
		}
	}

	setContainerSize() {
		// return 横屏会有问题
		if (!CC_JSB) {
			// cc.game.frame.style.width = window.innerWidth;
			// cc.game.frame.style.height = window.innerHeight;
			// if (this.resizeing) return;
			// setTimeout(() => {
			// 	// let frameSize = cc.view.getFrameSize()
			// 	let window_width = window.innerWidth || 1;
			// 	let window_height = window.innerHeight || 1;
			// 	// console.log(frameSize)
			// 	this.setDesignResolutionSize();
			// 	if (window_width / window_height <= this._width / this._height) {
			// 		//@ts-ignore
			// 		cc.view.setCanvasSize(window_width, window_height);
			// 		cc.game.canvas.style.paddingLeft = `0px`;
			// 	} else {
			// 		let width = (window_height / this._height) * this._width;
			// 		//@ts-ignore
			// 		cc.view.setCanvasSize(width, window_height);
			// 		cc.game.canvas.style.paddingLeft = `${(window_width - width) / 2}px`;
			// 	}
			// 	this.resizeing = false;
			// }, 0);
			// if (!this.hasInit) {
			// 	cc.view.resizeWithBrowserSize(false);

			// let info = cc.assetManager.getBundle("login").getInfoWithPath("ui/login/common_bg_jiazaijiemian");
			// if (info && info.uuid) {
			// 	let uuid = info.uuid;
			// 	let url = cc.assetManager.utils.getUrlWithUuid(uuid, { isNative: !!info.nativeVer, nativeExt: ".png" });
			// 	if (url.indexOf("undefined") < 0) {
			// 		//@ts-ignore
			// 		(<HTMLDivElement>cc.game.container.parentNode).style.backgroundImage = `url(${url})`;
			// 		(<HTMLDivElement>cc.game.container.parentNode).style.backgroundRepeat = `repeat`;
			// 	}
			// }
			// 	window.addEventListener("resize", this.setContainerSize.bind(this));
			// 	this.hasInit = true;
			// }
			// this.resizeing = true;
		}
		return;
	}

	private doHook() {
		// hook JSON.parse

		if (JSON["_parse"] == undefined) {
			JSON["_parse"] = JSON.parse;
			JSON.parse = function (t: string, r?: Function) {
				if (typeof t === "object" || Array.isArray(t)) {
					return t;
				} else if (t == undefined) {
					// console.warn('Json解析undefined');
					return [];
				} else if (t == "") {
					return [];
				} else {
					return JSON["_parse"]((t.trim && t.trim()) || t, r);
				}
			};
		}
	}

	update(dt: number) {
		UpdateMgr.Ins.onUpdate(dt);
		GameMgr.Ins.onUpdate(dt);
	}

	lateUpdate(dt: number) {
		UpdateMgr.Ins.onLateUpdate(dt);
	}

	// 各种登录完成后进入游戏，启动游戏逻辑
	private startLogic(target, args) {
		// 初始化战斗管理器
		BattleMgr.Ins;

		// 初始化 module
		let s2c = args[0];
		//冒险界面是在这里打开的
		this.initModule(s2c);

		// sdk打点需要玩家信息，初始化玩家信息后再打点
		if (AgentMgr.Ins.newRole) {
			AgentMgr.Ins.newRole = false;
			SDKMgr.Ins.nodeRecord(ReportType.CreateRole);
		}
		SDKMgr.Ins.nodeRecord(ReportType.StartGameLogic);
		this.initUI();
		this.delayToInit(1);
	}

	/**
	 * 初始化 module
	 */
	private initModule(s2c: GetLoginGameCommonInfoR_LoginGame_S2C) {
		ModuleMgr.Ins.init();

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

		// 各个模块初始完之后，执行 enterGame()函数
		ModuleMgr.Ins.enterGame();

		CommonModule.Ins.updateModuleData(s2c);
	}

	/**
	 * 初始化 UI
	 */
	private initUI() {
		GameMgr.Ins.gameStrat();
		let liveRoot = new cc.Node();
		this.node.addChild(liveRoot);
		BattleMgr.Ins.init(liveRoot);
		CommonModule.Ins.startGame();

		// UIMgr.Ins.open(MainView, UILayerType.Menu);
		if (GMModule.Ins.checkOpen()) {
			UIMgr.Ins.open(GMButton, UILayerType.GM);
		}
		//提前获取充值界面
		RechargeMgr.Ins.getGoodList();

		//提前获取技能数据
		SkillBTDataLoader.Ins.loadConfig(ResPathUtils.getSkillPath("data"));

		//战斗相关的
		UIMgr.Ins.addCloseExclude(MainView);
        
		//审核服配置 隐藏公告
		if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            CommonModule.Ins.getAnnouncementAndOpen(AnnouncementPanelType.Game, true)
        }

		//省电模式
		UIMgr.Ins.open(PowerSavePanel, UILayerType.SideCover);
	}

	/**
	 * @description: 可延迟初始化的部分
	 * @param {number} time
	 */
	private delayToInit(time: number = 1) {
		// BGM 播放提前到了登录页面 LoginView.ts#695
		return;
		TimeMgr.Ins.callLater(time, () => {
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

	private onLoginViewOpenDone() {
		UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this.onLoginViewOpenDone, this);
		if (this.wxFirstSceneComponent) {
			this.wxFirstSceneComponent.onLoginViewOpenDone();
		}
	}

	private _onHide(): void {
		SDKMgr.Ins.sdk.onHide();
	}

	private _onShow(): void {
		SDKMgr.Ins.sdk.onShow();
	}

	private _onError(source: any, args: string[]) {
		SDKMgr.Ins.customReportError(args[0], args[1] || "")
	}
}
