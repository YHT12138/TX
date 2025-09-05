import { ConstLO } from "../../config/ConstLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { GuildBasePanel } from "./GuildBasePanel";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildRequireInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EGuildPositionType_Guild_Enum, CreateGuild_Guild_C2S } from "../../proxy/proto/GuildProto";
import { List } from "../../extension/basecore/List";
import { GuildRandomNameLO } from "../../config/GuildRandomNameLO";

@RefClass
export class GuildCreationView extends GuildBasePanel {
	private _btn_close: CommonButtonComponent;
	private _avatarBgImg: GameSprite;
	private _avatarIconImg: GameSprite;
	private _bgPageView: cc.PageView;
	private _bgLeftbtn: CommonButtonComponent;
	private _bgRightbtn: CommonButtonComponent;
	private _avatarPageView: cc.PageView;
	private _avatarLeftbtn: CommonButtonComponent;
	private _avatarRightbtn: CommonButtonComponent;
	private _nameEdt: cc.EditBox;
	private _declarationEdt: cc.EditBox;
	private _costIconImg: GameSprite;
	private _costLb: cc.Label;
	private _createBtn: CommonButtonComponent;
	private _random_name_btn: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;
	// 蝶屋名前缀库
	private _guildAdjective: List<string> = new List<string>();
	// 蝶屋名后缀库
	private _guildNoun: List<string> = new List<string>();

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildCreationView";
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
		this._nameEdt = this.ResBase.getComponent("nameEdt", cc.EditBox);
		this._declarationEdt = this.ResBase.getComponent("declarationEdt", cc.EditBox);
		this._costIconImg = this.ResBase.getComponent("costIconImg", GameSprite);
		this._costLb = this.ResBase.getComponent("costLb", cc.Label);
		this._createBtn = this.ResBase.getComponent("createBtn", CommonButtonComponent);
		this._random_name_btn = this.ResBase.getComponent("random_name_btn", CommonButtonComponent);
	}

	public initRunData() {
		super.initRunData();

		// 预处理蝶屋名称字库
		GuildRandomNameLO.store.getValues().forEach((cfg: GuildRandomNameLO) => {
			if (null != cfg.adjective && "" != cfg.adjective) {
				this._guildAdjective.add(cfg.adjective);
			}
			if (null != cfg.noun && "" != cfg.noun) {
				this._guildNoun.add(cfg.noun);
			}
		});
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseHandle, this);
		this._bgLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onBgLeftbtnTouchEndHandle, this);
		this._bgRightbtn.addListener(BtnEventType.OnTouchEnd, this._onBgRightbtnTouchEndHandle, this);
		this._avatarLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onAvatarLeftbtnTouchEndHandle, this);
		this._avatarRightbtn.addListener(BtnEventType.OnTouchEnd, this._onAvatarRightbtnTouchEndHandle, this);
		this._createBtn.addListener(BtnEventType.OnTouchEnd, this._onCreateBtnTouchEndHandle, this);
		this._random_name_btn.addListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);
		this._bgPageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeBgHandle, this);
		this._bgPageView.node.on(cc.Node.EventType.TOUCH_END, this._changeBgHandle, this);
		this._avatarPageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeAvatarHandle, this);
		this._avatarPageView.node.on(cc.Node.EventType.TOUCH_END, this._changeAvatarHandle, this);
		this._module.addListener(GuildModuleEventType.CreateGuildRResponse, this._onGetApplyGuildRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseHandle, this);
		this._bgLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onBgLeftbtnTouchEndHandle, this);
		this._bgRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onBgRightbtnTouchEndHandle, this);
		this._avatarLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onAvatarLeftbtnTouchEndHandle, this);
		this._avatarRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onAvatarRightbtnTouchEndHandle, this);
		this._createBtn.removeListener(BtnEventType.OnTouchEnd, this._onCreateBtnTouchEndHandle, this);
		this._random_name_btn.removeListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);
		this._bgPageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeBgHandle, this);
		this._bgPageView.node.off(cc.Node.EventType.TOUCH_END, this._changeBgHandle, this);
		this._avatarPageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeAvatarHandle, this);
		this._avatarPageView.node.off(cc.Node.EventType.TOUCH_END, this._changeAvatarHandle, this);
		this._module.removeListener(GuildModuleEventType.CreateGuildRResponse, this._onGetApplyGuildRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onGetPlayerGuildRResponseHandle, this);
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

	/**关闭界面 */
	private _onCloseHandle() {
		this.close();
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

	/**创建工会回调 */
	private _onGetApplyGuildRResponseHandle() {
		PopMgr.Ins.show(i18n("创建成功"));

		// 请求基本信息
		this._module.getGuildBaseInfo();

		this.close(true);
	}

	private _onGetPlayerGuildRResponseHandle() {
		if (this._module.playerGuild.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
			this.close(true);
		}
	}

	private _onCreateBtnTouchEndHandle() {
		if ("" == this._nameEdt.string) {
			PopMgr.Ins.show(i18n("名称不能为空"));
			return;
		}

		if ("" == this._declarationEdt.string) {
			PopMgr.Ins.show(i18n("宣言不能为空"));
			return;
		}

		let wordCoutLimit = JSON.parse(ConstLO.get("GuildNoticeWordCoutLimit").constValue);
		if (this._declarationEdt.string.length > wordCoutLimit) {
			PopMgr.Ins.show(i18n`宣言字数不得超过${wordCoutLimit}个`);
			return;
		}

		let c2s: CreateGuild_Guild_C2S = new CreateGuild_Guild_C2S();
		c2s.name = this._nameEdt.string == "" ? this._nameEdt.placeholder : this._nameEdt.string;
		c2s.icon = this._avatarBgImg.spriteFrame.name;
		c2s.avatar = this._avatarIconImg.spriteFrame.name;

		let requireInfo: GuildRequireInfo_GameDef_S2C = new GuildRequireInfo_GameDef_S2C();
		requireInfo.agreeAll = false;
		requireInfo.requireFightCap = 0;
		requireInfo.requireLevel = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).ext.requestLevel;
		c2s.requireInfo = requireInfo;
		c2s.notice = this._declarationEdt.string;
		c2s.inviteContent = ConstLO.get("GuildDefaultInviteContent").constValue;
		GuildProxy.Ins.CreateGuildRequest(c2s, []);
	}

	/**随机名字 */
	private _onRandomNameBtnTouchEndHandle() {
		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;
	}

	public updateView(args: any) {
		super.updateView(args);

		let costConf = JSON.parse(ConstLO.get("CreateGuildCosts").constValue)[0];
		let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costConf[0], costConf[1]);
		this._costIconImg.source = loader.icon;
		this._costLb.string = costConf[2];

		let wordCoutLimit = JSON.parse(ConstLO.get("GuildNoticeWordCoutLimit").constValue);
		this._declarationEdt.placeholder = i18n`（点击输入内容，${wordCoutLimit}字以内）`;
		this._declarationEdt.string = this._module.getNoticeRandom();
		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;
	}
}
