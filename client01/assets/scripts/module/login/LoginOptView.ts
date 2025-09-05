/**
 * @description: 登录界面
 * @author: Zeros
 */

import { AgentEventType } from "../../core/agent/AgentEventType";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SocketStatusType } from "../../extension/socket/types/SocketStatusType";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UserCenterView } from "./UserCenterView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { LoginServersPanel } from "./LoginServersPanel";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GuideModule } from "../guide/GuideModule";
import { UIUtils } from "../../core/utils/UIUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { AgentConfig } from "../../AgentConfig";
import { LoadingProcessTips, PerformType } from "../../core/constant/ClientEnum";
import { SubView } from "../../core/view/compoment/SubView";
import { LoginMgr } from "./LoginMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { LoginCacheVo } from "./LoginCacheVo";
import { LoginMgrEventType } from "./types/LoginMgrEventType";
import { LoginStageType } from "./types/LoginStageType";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { CommonModule } from "../common/CommonModule";
import { AnnouncementPanelType } from "../common/view/AnnouncementPanel";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { KefuPanel } from "./KefuPanel";
import { NativeCaller } from "../../extension/native/NativeCaller";
import { GameMgr } from "../../core/manager/GameMgr";
import { CommonLanguageSelect } from "../common/component/CommonLanguageSelect";

@RefClass
export class LoginOptView extends SubView {
	private _userBtn: GameButton;
	private _noticeBtn: GameButton;
	private _serverBtn: CommonButtonComponent;

	private _gp_button: cc.Node;
	private _gp_button1: cc.Node;
	private _guideBtn: GameButton;
	private _audit_btn: GameButton;

	private _guideSelectNode: cc.Node;
	private _auditSelectNode: cc.Node;
	private _lb_desc: cc.Label;
	private descTween: cc.Tween;
	private node_serve: cc.Node;
	private _gp_start: GameButton;
	private _editor_map_btn: CommonButtonComponent;
	private _language_select_btn: CommonButtonComponent;
	private _community_btn: CommonButtonComponent;
	private _kefu_btn: CommonButtonComponent;


	public init(root: cc.Node) {
		super.init(root);

		this._userBtn = this.ResBase.getComponent("user_btn", GameButton);
		this._noticeBtn = this.ResBase.getComponent("notice_btn", GameButton);
		this._serverBtn = this.ResBase.getComponent("Node_server", CommonButtonComponent);

		this._gp_button = this.ResBase.getNode("gp_button");
		this._gp_button1 = this.ResBase.getNode("gp_button1");
		this._guideBtn = this.ResBase.getComponent("guide_btn", GameButton);
		this._audit_btn = this.ResBase.getComponent("audit_btn", GameButton);

		this._guideSelectNode = this.ResBase.getNode("guideSelected");
		this._auditSelectNode = this.ResBase.getNode("auditSelected");
		this._lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);
		this._gp_start = this.ResBase.getComponent("gp_start", GameButton);
		this.node_serve = this.ResBase.getNode("node_serve");
		this._editor_map_btn = this.ResBase.getComponent("editor_map_btn", CommonButtonComponent);
		this._language_select_btn = this.ResBase.getComponent("language_select_btn", CommonButtonComponent);
		this._community_btn = this.ResBase.getComponent("community_btn", CommonButtonComponent);
		this._kefu_btn = this.ResBase.getComponent("kefu_btn", CommonButtonComponent);

		this.descTween = UIUtils.blink(this._lb_desc.node, 1);

		let guideDefaulEnable = true;
		if (AgentConfig.Ins.AGENT_CODE == "test") {
			guideDefaulEnable = false;
			this._editor_map_btn.node.active = true;
		}
		let cache = UserCacheMgr.Ins.getGlobalData<LoginCacheVo>("LoginCacheVo");

		if (!cache || cache.skipGuide == 0) {
			let closeGuide = SDKMgr.Ins.getPerformConfig(PerformType.CloseGuide, !guideDefaulEnable);
			if (closeGuide) {
				this._guideBtn.node.active = true;
				this._audit_btn.node.active = true;
				SDKMgr.Ins.isShenHeServer = this._auditSelectNode.active;
				GuideModule.Ins.isSkip = !this._guideSelectNode.active;
			} else {
				this._guideBtn.node.active = false;
				this._audit_btn.node.active = false;
				GuideModule.Ins.isSkip = false;
			}
		} else {
			this._guideBtn.node.active = true;
			this._audit_btn.node.active = true;
			if (cache.skipGuide == 1) {
				this._guideSelectNode.active = true;
				GuideModule.Ins.isSkip = false;
			} else {
				this._guideSelectNode.active = false;
				GuideModule.Ins.isSkip = true;
			}
		}

        if (SDKMgr.Ins.getPerformConfig(PerformType.HideKefuBtn, 0) == 1) {
            this._kefu_btn.node.active = false;
        } else {
            this._kefu_btn.node.active = true;
        }

		this.updateSelectdServer();

		//审核服配置 登录界面屏蔽(目前默认关闭审核服且不保存审核服开关数据)
		if  (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			this._gp_button.active = false
			this._gp_button1.active = false
			this._guideBtn.node.active = false
			this._audit_btn.node.active = false
		}
	}

	public initRunData(args?: any): void {
		super.initRunData(args);

		this.stageChanged(LoginMgr.Ins, [LoginMgr.Ins.loginStageType]);
	}

	private stageChanged(target: LoginMgr, args: [number]) {
		let stageType: number = args[0];
		let info = "---";
		if (stageType == LoginStageType.DoLoginSucc) {
			info = i18n("点击开始游戏");
		} else {
			let tipInfo = LoadingProcessTips[LoginMgr.Ins.loginStageType];
			if (tipInfo) {
				info = i18n(tipInfo.tips);
			} else {
				info = "---";
			}
		}

		this?._lb_desc?.isValid && (this._lb_desc.string = info ?? "---");

		if (stageType == LoginStageType.LoadingSdkFaild) {
			this._lb_desc && (this._lb_desc.string = this._lb_desc.string + "\n" + this._sdkErrMsgTmp);
		}
	}

	/**
	 * 未选中服务器
	 */
	private onUnselectedServerHandler() {
		this._lb_desc.string = i18n("缺少有效的服务器信息！");
	}

	/**
	 * 正在维护中
	 */
	private _onMaintainedHandler() {
		this._lb_desc.string = i18n("服务器正在维护中！");
	}

	// TODO 记录sdk登录失败错误信息
	private _sdkErrMsgTmp: string = "";
	set sdkErrMsgTmp(v: string) {
		this._sdkErrMsgTmp = v
	}
	/**
	 * TODO sdk登录失败回调
	 * @param target
	 * @param args
	 */
	private _onSdkLoginFaildHandler(target: SDKMgr, args: [string]) {
		let errMsg = args[0];
		this._sdkErrMsgTmp = errMsg ?? "errMsg is none";

		this._lb_desc.string = this._lb_desc.string + "\n" + this._sdkErrMsgTmp;
	}

	/**
	 * @description: 点击用户中心
	 */
	private onClickUserCenterBtnHandler() {
		if (AgentConfig.Ins.useThirdSystem) {
			GameMgr.Ins.restart();
		} else {
			JumpMgr.Ins.jumpTo(UserCenterView);
		}
	}

	/**
	 * @description: 点击公告
	 */
	private onClickNoticeBtnHandler() {
		CommonModule.Ins.getAnnouncementAndOpen(AnnouncementPanelType.Channel, false, true)
	}

	/**
	 * @description: 选服
	 */
	private onClickServerBtnHandler() {
		// if (AgentMgr.Ins.loginStatus < SocketStatusType.PHP_LOGIN_SUCCESS) {
		// 	PopMgr.Ins.show("请先登录账号！");
		// 	return;
		// }

		UIMgr.Ins.open(LoginServersPanel, UILayerType.View);
	}

	private updateSelectdServer() {
		let serverInfo = AgentMgr.Ins.selectServer;
		if (serverInfo) {
			let playerName = serverInfo.sChineseName_Alias;
			if (playerName) {
				this._serverBtn.string = playerName + '(' + i18n`${serverInfo.area}服` + ')';
			} else {
				this._serverBtn.string = serverInfo.list_name + " " + i18n`${serverInfo.area}服`;
			}
		} else {
			this._serverBtn.string = i18n("正在拉取");
		}
	}

	/**
	 * @description: 点击进入游戏
	 */
	private onClickEntryGameBtnHandler() {
		console.log("onClickEntryGameBtnHandler " + AgentMgr.Ins.loginStatus)
		if (LoginMgr.Ins.loginStageType == LoginStageType.WaitServerOpen) {
			AgentMgr.Ins.getServerList()
			return
		}
		if (AgentMgr.Ins.loginStatus < SocketStatusType.PHP_LOGIN_SUCCESS) {
			LoginMgr.Ins.start();
			return;
		}

		//审核服配置 默认开启审核服时屏蔽引导
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            GuideModule.Ins.isSkip = true;
        }

		LoginMgr.Ins.dispatchEvent(LoginMgrEventType.ClickedTheLoginView);
		this.root.active = false;
		LoginMgr.Ins.doConnectServer();
	}

	// /**
	//  * 登录登录服成功
	//  */
	// private loginloginSuccessHandler(res: LoginR_Login_S2C) {
	// 	console.log("登录服登录成功");
	// 	this._lb_desc.string = "连接服务器成功";
	// }

	// /**
	//  * @description: PHP登录成功
	//  */
	// private phpLoginSuccessHandler(target: AgentMgr, args: any[]) {
	// 	if (!AgentMgr.Ins.selectServer) {
	// 		this._lb_desc.string = "正在获取服务器列表...";
	// 	} else {
	// 		this._lb_desc.string = "点击开始游戏";
	// 	}
	// }

	/**
	 * @description: 获取服务器列表成功
	 */
	private getServerListSuccessHandler(target: AgentMgr, args: any[]) {
		console.log("拉取服务器列表成功", AgentMgr.Ins.allServerData);
		this._lb_desc.string = i18n("点击开始游戏");
	}

	private onTouchGuideBtnHandler() {
		this._guideSelectNode.active = !this._guideSelectNode.active;
		GuideModule.Ins.isSkip = !this._guideSelectNode.active;

		let cache = UserCacheMgr.Ins.getGlobalData<LoginCacheVo>("LoginCacheVo");
		if (!cache) {
			cache = new LoginCacheVo();
		}
		cache.skipGuide = this._guideSelectNode.active ? 1 : 2;
		UserCacheMgr.Ins.saveGlobalData("LoginCacheVo", cache);
	}

	//审核服配置 是否开启
	private onTouchAuditBtnHandler() {
		this._auditSelectNode.active = !this._auditSelectNode.active;
		SDKMgr.Ins.isShenHeServer = this._auditSelectNode.active;

		//如果是审核服默认关闭新手引导
		GuideModule.Ins.isSkip = this._auditSelectNode.active;
		let cache = UserCacheMgr.Ins.getGlobalData<LoginCacheVo>("LoginCacheVo");
		if (!cache) {
			cache = new LoginCacheVo();
		}
		cache.skipGuide = !this._guideSelectNode.active ? 1 : 2;
		UserCacheMgr.Ins.saveGlobalData("LoginCacheVo", cache);
	}

	private onClickMapEditor(): void {
		UIMgr.Ins.dispose();
		cc.director.loadScene("mapEditor");
	}

	private onClickKeFu(): void {
        if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch, 0)) {
            UIMgr.Ins.open(KefuPanel, UILayerType.View)
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch2, 0)) {
            SDKMgr.Ins.sdk.cmd({
                type: "kefu",
            })
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch3, 0)) {
            SDKMgr.Ins.sdk.cmd({
                type: "kefu3",
            })
        } else {
            if (SDKMgr.Ins.getPerformConfig(PerformType.CBKefu, 0)) {
                let msg = {
                    "method": "kefu"
                }
                NativeCaller.Ins.call(JSON.stringify(msg));
            } else {
                PopMgr.Ins.show(i18n`敬请期待`)
            }
        }
	}

	private onClickLanguageSelect() {
		UIMgr.Ins.open(CommonLanguageSelect, UILayerType.View);
	}

	private onCommunity() {
		cc.sys.openURL(SDKMgr.Ins.getPerformConfig(PerformType.GameBBSUrl, ""));
	}

	protected addEvents() {
		// AgentMgr.Ins.addListener(AgentEventType.LoginPhpSuccess, this.phpLoginSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.GetLastLoginAccountInfoSuccess, this.getServerListSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.SelectServerChanged, this.updateSelectdServer, this);
		// AgentMgr.Ins.addListener(AgentEventType.LoginLoginSuccess, this.loginloginSuccessHandler, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.StageChanged, this.stageChanged, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.unselectedServer, this.onUnselectedServerHandler, this);
		LoginMgr.Ins.addListener(LoginMgrEventType.Maintained, this._onMaintainedHandler, this);
		SDKMgr.Ins.addListener(SDKMgrEvents.SdkLoginFaild, this._onSdkLoginFaildHandler, this);

		this._userBtn.addListener(BtnEventType.OnTouchTap, this.onClickUserCenterBtnHandler, this);
		this._noticeBtn.addListener(BtnEventType.OnTouchTap, this.onClickNoticeBtnHandler, this);
		this._gp_start.addListener(BtnEventType.OnTouchTap, this.onClickEntryGameBtnHandler, this);
		this._serverBtn.addListener(BtnEventType.OnTouchTap, this.onClickServerBtnHandler, this);
		this._guideBtn.addListener(BtnEventType.OnTouchTap, this.onTouchGuideBtnHandler, this);
		this._audit_btn.addListener(BtnEventType.OnTouchTap, this.onTouchAuditBtnHandler, this);
		this._editor_map_btn.addListener(BtnEventType.OnTouchTap, this.onClickMapEditor, this);
		this._language_select_btn.addListener(BtnEventType.OnTouchTap, this.onClickLanguageSelect, this);
		this._community_btn.addListener(BtnEventType.OnTouchTap, this.onCommunity, this);
		this._kefu_btn.addListener(BtnEventType.OnTouchTap, this.onClickKeFu, this);

		this.descTween.start();
	}

	protected removeEvents() {
		// AgentMgr.Ins.removeListener(AgentEventType.LoginPhpSuccess, this.phpLoginSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.GetLastLoginAccountInfoSuccess, this.getServerListSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.SelectServerChanged, this.updateSelectdServer, this);
		// AgentMgr.Ins.removeListener(AgentEventType.LoginLoginSuccess, this.loginloginSuccessHandler, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.StageChanged, this.stageChanged, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.unselectedServer, this.onUnselectedServerHandler, this);
		LoginMgr.Ins.removeListener(LoginMgrEventType.Maintained, this._onMaintainedHandler, this);
		SDKMgr.Ins.removeListener(SDKMgrEvents.SdkLoginFaild, this._onSdkLoginFaildHandler, this);

		this._userBtn.removeListener(BtnEventType.OnTouchTap, this.onClickUserCenterBtnHandler, this);
		this._noticeBtn.removeListener(BtnEventType.OnTouchTap, this.onClickNoticeBtnHandler, this);
		this._gp_start.removeListener(BtnEventType.OnTouchTap, this.onClickEntryGameBtnHandler, this);
		this._serverBtn.removeListener(BtnEventType.OnTouchTap, this.onClickServerBtnHandler, this);
		this._guideBtn.removeListener(BtnEventType.OnTouchTap, this.onTouchGuideBtnHandler, this);
		this._audit_btn.removeListener(BtnEventType.OnTouchTap, this.onTouchAuditBtnHandler, this);
		this._editor_map_btn.removeListener(BtnEventType.OnTouchTap, this.onClickMapEditor, this);
		this._editor_map_btn.removeListener(BtnEventType.OnTouchTap, this.onClickKeFu, this);
		this._language_select_btn.removeListener(BtnEventType.OnTouchTap, this.onClickLanguageSelect, this);
		this._community_btn.removeListener(BtnEventType.OnTouchTap, this.onCommunity, this);

		this.descTween.stop();
	}

}
