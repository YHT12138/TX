import { ConstLO } from "../../config/ConstLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { GuildRequireInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ModifyRequire_Guild_C2S, ChangeAvatar_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

@RefClass
export class GuildUpdateRecruitmentView extends GuildBasePanel {
	private _btn_close: CommonButtonComponent;
	private _avatarBgImg: GameSprite;
	private _avatarIconImg: GameSprite;
	private _bgPageView: cc.PageView;
	private _bgLeftbtn: CommonButtonComponent;
	private _bgRightbtn: CommonButtonComponent;
	private _avatarPageView: cc.PageView;
	private _avatarLeftbtn: CommonButtonComponent;
	private _avatarRightbtn: CommonButtonComponent;
	private _checkTypePageView: cc.PageView;
	private _checkLeftbtn: CommonButtonComponent;
	private _checkRightbtn: CommonButtonComponent;
	private applyFightCapGp: cc.Node;
	private applyFightCapEdt: cc.EditBox;
	// private _recruitmentEdt: cc.EditBox;
	private _confirmBtn: CommonButtonComponent;

	// 审核条件
	private _requireInfo: GuildRequireInfo_GameDef_S2C;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildUpdateRecruitmentView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._avatarBgImg = this.ResBase.getComponent("avatarBgImg", GameSprite);
		this._avatarIconImg = this.ResBase.getComponent("avatarIconImg", GameSprite);
		this._bgPageView = this.ResBase.getComponent("bgPageView", cc.PageView);
		this._bgLeftbtn = this.ResBase.getComponent("bgLeftbtn", CommonButtonComponent);
		this._bgRightbtn = this.ResBase.getComponent("bgRightbtn", CommonButtonComponent);
		this._avatarPageView = this.ResBase.getComponent("avatarPageView", cc.PageView);
		this._avatarLeftbtn = this.ResBase.getComponent("avatarLeftbtn", CommonButtonComponent);
		this._avatarRightbtn = this.ResBase.getComponent("avatarRightbtn", CommonButtonComponent);
		this._checkTypePageView = this.ResBase.getComponent("checkTypePageView", cc.PageView);
		this._checkLeftbtn = this.ResBase.getComponent("checkLeftbtn", CommonButtonComponent);
		this._checkRightbtn = this.ResBase.getComponent("checkRightbtn", CommonButtonComponent);
		this.applyFightCapGp = this.ResBase.getNode("applyFightCapGp");
		this.applyFightCapEdt = this.ResBase.getComponent("applyFightCapEdt", cc.EditBox);
		// this._recruitmentEdt = this.ResBase.getComponent("recruitmentEdt", cc.EditBox);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
	}

	public initRunData() {
		super.initRunData();
		let originalRequireInfo: GuildRequireInfo_GameDef_S2C = this._module.playerGuildDetail?.guild?.requireInfo;
		this._requireInfo = new GuildRequireInfo_GameDef_S2C();
		this._requireInfo.agreeAll = originalRequireInfo.agreeAll;
		this._requireInfo.requireFightCap = originalRequireInfo.requireFightCap;
		this._requireInfo.requireLevel = originalRequireInfo.requireLevel;
		
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._bgLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onBgLeftbtnTouchEndHandle, this);
		this._bgRightbtn.addListener(BtnEventType.OnTouchEnd, this._onBgRightbtnTouchEndHandle, this);
		this._avatarLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onAvatarLeftbtnTouchEndHandle, this);
		this._avatarRightbtn.addListener(BtnEventType.OnTouchEnd, this._onAvatarRightbtnTouchEndHandle, this);
		this._checkLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onCheckLeftbtnTouchEndHandle, this);
		this._checkRightbtn.addListener(BtnEventType.OnTouchEnd, this._onCheckRightbtnTouchEndHandle, this);
		this._bgPageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeBgHandle, this);
		this._bgPageView.node.on(cc.Node.EventType.TOUCH_END, this._changeBgHandle, this);
		this._avatarPageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeAvatarHandle, this);
		this._avatarPageView.node.on(cc.Node.EventType.TOUCH_END, this._changeAvatarHandle, this);
		this._checkTypePageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeCheckTypeHandle, this);
		this._checkTypePageView.node.on(cc.Node.EventType.TOUCH_END, this._changeCheckTypeHandle, this);

		this._module.addListener(GuildModuleEventType.GuildDetailUpdate, this._onChangeSuccessHandler, this);
		this._module.addListener(GuildModuleEventType.ModifyRequireRResponse, this._onChangeSuccessHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._bgLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onBgLeftbtnTouchEndHandle, this);
		this._bgRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onBgRightbtnTouchEndHandle, this);
		this._avatarLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onAvatarLeftbtnTouchEndHandle, this);
		this._avatarRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onAvatarRightbtnTouchEndHandle, this);
		this._checkLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onCheckLeftbtnTouchEndHandle, this);
		this._checkRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onCheckRightbtnTouchEndHandle, this);
		this._bgPageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeBgHandle, this);
		this._bgPageView.node.off(cc.Node.EventType.TOUCH_END, this._changeBgHandle, this);
		this._avatarPageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeAvatarHandle, this);
		this._avatarPageView.node.off(cc.Node.EventType.TOUCH_END, this._changeAvatarHandle, this);
		this._checkTypePageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeCheckTypeHandle, this);
		this._checkTypePageView.node.off(cc.Node.EventType.TOUCH_END, this._changeCheckTypeHandle, this);

		this._module.removeListener(GuildModuleEventType.GuildDetailUpdate, this._onChangeSuccessHandler, this);
		this._module.removeListener(GuildModuleEventType.ModifyRequireRResponse, this._onChangeSuccessHandler, this);
	}

	/**切换背景显示 */
	private _changeBgHandle() {
		let imgName = this._bgPageView.getPages()[this._bgPageView.getCurrentPageIndex()].getComponent(GameSprite).spriteFrame.name;
		this._avatarBgImg.source = `guild/ui/guild/${imgName}`;
	}

	/**切换头像显示 */
	private _changeAvatarHandle() {
		let imgName = this._avatarPageView.getPages()[this._avatarPageView.getCurrentPageIndex()].getComponent(GameSprite).spriteFrame.name;
		this._avatarIconImg.source = `guild/ui/guild/${imgName}`;
	}

	/**
	 * 切审核类型
	 * index: 0 => 需要验证审批
	 * index: 1 => 允许任何人加入
	 * */
	private _changeCheckTypeHandle() {
		switch (this._checkTypePageView.getCurrentPageIndex()) {
			case 0: {
				this._requireInfo.agreeAll = false;
				this.applyFightCapGp.active = true;
				break;
			}
			case 1: {
				this._requireInfo.agreeAll = true;
				this.applyFightCapGp.active = false;
				break;
			}
		}
	}

	/**背景向左 */
	private _onBgLeftbtnTouchEndHandle() {
		let curPageIndex = this._bgPageView.getCurrentPageIndex();
		this._bgPageView.setCurrentPageIndex(--curPageIndex);
		this._changeBgHandle();
	}

	/**背景向右 */
	private _onBgRightbtnTouchEndHandle() {
		let curPageIndex = this._bgPageView.getCurrentPageIndex();
		this._bgPageView.setCurrentPageIndex(++curPageIndex);
		this._changeBgHandle();
	}

	/**图标向左 */
	private _onAvatarLeftbtnTouchEndHandle() {
		let curPageIndex = this._avatarPageView.getCurrentPageIndex();
		this._avatarPageView.setCurrentPageIndex(--curPageIndex);
		this._changeAvatarHandle();
	}

	/**图标向右 */
	private _onAvatarRightbtnTouchEndHandle() {
		let curPageIndex = this._avatarPageView.getCurrentPageIndex();
		this._avatarPageView.setCurrentPageIndex(++curPageIndex);
		this._changeAvatarHandle();
	}

	/**审核向左 */
	private _onCheckLeftbtnTouchEndHandle() {
		let curPageIndex = this._checkTypePageView.getCurrentPageIndex();
		this._checkTypePageView.setCurrentPageIndex(--curPageIndex);
		this._changeCheckTypeHandle();
	}

	/**审核向右 */
	private _onCheckRightbtnTouchEndHandle() {
		let curPageIndex = this._checkTypePageView.getCurrentPageIndex();
		this._checkTypePageView.setCurrentPageIndex(++curPageIndex);
		this._changeCheckTypeHandle();
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		let wordCoutLimit = JSON.parse(ConstLO.get("GuildRecruitingWordCoutLimit").constValue);
		// if (this._recruitmentEdt.string.length > wordCoutLimit) {
		// 	PopMgr.Ins.show(`字数不得超过${wordCoutLimit}个`);
		// 	return;
		// }

		// 战力限制
		if ("" == this.applyFightCapEdt.string) {
			PopMgr.Ins.show(i18n("请输入申请战力"));
			return;
		} else {
			let requireFightCap = Number(this.applyFightCapEdt.string);
			if (Number.isNaN(requireFightCap)) {
				PopMgr.Ins.show(i18n("请输入申请战力"));
				return;
			}
			this._requireInfo.requireFightCap = requireFightCap;
		}

		// 招募信息
		let inviteContent = "";
		// if ("" != this._recruitmentEdt.string) {
		// 	inviteContent = this._recruitmentEdt.string;
		// } else {
		// 	inviteContent = this._recruitmentEdt.placeholder;
		// }

		// 修改招募条件
		let modifyRequireC2s: ModifyRequire_Guild_C2S = new ModifyRequire_Guild_C2S();
		modifyRequireC2s.requireInfo = this._requireInfo;
		modifyRequireC2s.inviteContent = inviteContent;
		GuildProxy.Ins.ModifyRequireRequest(modifyRequireC2s, []);

		// 修改头像
		let changeAvatarC2s: ChangeAvatar_Guild_C2S = new ChangeAvatar_Guild_C2S();
		changeAvatarC2s.icon = this._avatarBgImg.spriteFrame.name;
		changeAvatarC2s.avatar = this._avatarIconImg.spriteFrame.name;
		GuildProxy.Ins.ChangeAvatarRequest(changeAvatarC2s, []);
	}

	/**
	 * 修改完成回调
	 */
	private _onChangeSuccessHandler() {
		PopMgr.Ins.show(i18n`修改成功`);
		// GuildProxy.Ins.GetApplyListRequest([]);
		this.close();
	}

	public updateView(args?: any) {
		super.updateView(args);

		let guild = this._module.playerGuildDetail?.guild;

		this.applyFightCapEdt.string = guild.requireInfo.requireFightCap + "";

		// let wordCoutLimit = JSON.parse(ConstLO.get("GuildRecruitingWordCoutLimit").constValue);
		// this._recruitmentEdt.maxLength = wordCoutLimit;
		// this._recruitmentEdt.placeholder = `${guild.name}，欢迎各英豪加入一起玩耍哦~`;
		// this._recruitmentEdt.string = guild.inviteContent;

		this._avatarIconImg.source = guild.avatar ? `guild/ui/guild/${guild.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		this._avatarBgImg.source = guild.icon ? `guild/ui/guild/${guild.icon}` : "guild/ui/guild/gonghui_img_tuan1";

		let bgIndex = 0;
		let bgPageView = this._bgPageView.getPages();
		for (let i = 0, len = bgPageView.length; i < len; i++) {
			let sp = bgPageView[i].getComponent(GameSprite);
			if (sp.spriteFrame.name.indexOf(guild.icon) != -1) {
				bgIndex = i;
				break;
			}
		}
		this._bgPageView.setCurrentPageIndex(bgIndex);

		let avatarIndex = 0;
		let avatarPageView = this._avatarPageView.getPages();
		for (let i = 0, len = avatarPageView.length; i < len; i++) {
			let sp = avatarPageView[i].getComponent(GameSprite);
			if (sp.spriteFrame.name.indexOf(guild.avatar) != -1) {
				avatarIndex = i;
				break;
			}
		}
		this._avatarPageView.setCurrentPageIndex(avatarIndex);

		if (guild.requireInfo.agreeAll) {
			this._checkTypePageView.setCurrentPageIndex(1);
		} else {
			this._checkTypePageView.setCurrentPageIndex(0);
		}
	}
}
