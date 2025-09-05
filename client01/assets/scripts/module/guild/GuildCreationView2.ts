import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { GuildAvatarLO } from "../../config/GuildAvatarLO";
import { GuildIconLO } from "../../config/GuildIconLO";
import { GuildRandomNameLO } from "../../config/GuildRandomNameLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildRequireInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CreateGuild_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { ChatModule } from "../chat/ChatModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { GuildAvatarSelectItem } from "./component/GuildAvatarSelectItem";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { GuildCondType } from "./types/GuildType";
import { GuildAvatarSelectItemVo } from "./vos/GuildAvatarSelectItemVo";

enum TabType {
	None = -1,
	Condition,
	AvatarBg,
	Avatar,
}

@RefClass
export class GuildCreationView2 extends GuildBasePanel {
	private readonly GuildIconCreationTabRp: string = "GuildIconCreationTabRp";
	private readonly GuildAvatarCreationTab: string = "GuildAvatarCreationTab";

	private route_tab_bar: TabBarComponent;
	private list: ScrollerListComponent<GuildAvatarSelectItemVo>;
	private cur_item: cc.Node;
	private cond_gp: cc.Node;
	private avatar_gp: cc.Node;
	private cur_avatar_bg: GameSprite;
	private cur_avatar: GameSprite;
	private name_lb_gp: cc.Node;
	private cur_name_lb: cc.Label;
	private date_lb_gp: cc.Node;
	private cur_date_lb: cc.Label;
	private cond_lb_gp: cc.Node;
	private cur_cond_lb: cc.Label;
	private btn_close: CommonButtonComponent;
	private confirmBtn: CommonButtonComponent;
	private creation_cond_gp: cc.Node;
	private _nameEdt: cc.EditBox;
	private _declarationEdt: cc.EditBox;
	private _costIconImg: GameSprite;
	private _costLb: cc.Label;
	private _random_name_btn: CommonButtonComponent;

	// 当前选中页签
	private _curType: TabType = TabType.None;
	// 当前选中的旗帜背景
	private _curAvatarBgIndex: number = -1;
	private _curAvatarBgVo: GuildAvatarSelectItemVo = null;
	// 当前选中的旗帜图标
	private _curAvatarIndex: number = -1;
	private _curAvatarVo: GuildAvatarSelectItemVo = null;
	// 蝶屋名前缀库
	private _guildAdjective: List<string> = new List<string>();
	// 蝶屋名后缀库
	private _guildNoun: List<string> = new List<string>();
	// 名称是否合格
	private _isNameOk: boolean = false;
	// 宣言是否合格
	private _isNoticeOk: boolean = false;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildUpdateRecruitmentView2";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.route_tab_bar = this.ResBase.getComponent("route_tab_bar", TabBarComponent);
		this.route_tab_bar.onItemSelectCallback = this._onTabbarSelect.bind(this);
		this.list = this.ResBase.getComponent("list", ScrollerListComponent);
		this.list.setItemComponent(GuildAvatarSelectItem);
		this.cur_item = this.ResBase.getNode("cur_item");
		this.cond_gp = this.ResBase.getNode("cond_gp");
		this.avatar_gp = this.ResBase.getNode("avatar_gp");
		this.cur_avatar_bg = this.ResBase.getComponent("cur_avatar_bg", GameSprite);
		this.cur_avatar = this.ResBase.getComponent("cur_avatar", GameSprite);
		this.name_lb_gp = this.ResBase.getNode("name_lb_gp");
		this.cur_name_lb = this.ResBase.getComponent("cur_name_lb", cc.Label);
		this.date_lb_gp = this.ResBase.getNode("date_lb_gp");
		this.cur_date_lb = this.ResBase.getComponent("cur_date_lb", cc.Label);
		this.cond_lb_gp = this.ResBase.getNode("cond_lb_gp");
		this.cur_cond_lb = this.ResBase.getComponent("cur_cond_lb", cc.Label);
		this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this.confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
		this.creation_cond_gp = this.ResBase.getNode("creation_cond_gp");
		this._nameEdt = this.ResBase.getComponent("nameEdt", cc.EditBox);
		this._declarationEdt = this.ResBase.getComponent("declarationEdt", cc.EditBox);
		this._costIconImg = this.ResBase.getComponent("costIconImg", GameSprite);
		this._costLb = this.ResBase.getComponent("costLb", cc.Label);
		this._random_name_btn = this.ResBase.getComponent("random_name_btn", CommonButtonComponent);

		this.cond_gp.active = false;
		this.confirmBtn.label.string = i18n("创建");

		this._curAvatarBgIndex = 0;
		this._curAvatarBgVo = new GuildAvatarSelectItemVo();
		this._curAvatarBgVo.guildIconCfg = GuildIconLO.store.getValueByIndex(this._curAvatarBgIndex);
		this._curAvatarBgVo.index = this._curAvatarBgIndex;
		this._curAvatarBgVo.isSelected = true;

		this._curAvatarIndex = 0;
		this._curAvatarVo = new GuildAvatarSelectItemVo();
		this._curAvatarVo.guildAvatarCfg = GuildAvatarLO.store.getValueByIndex(this._curAvatarIndex);
		this._curAvatarVo.index = this._curAvatarIndex;
		this._curAvatarVo.isSelected = true;

		this._initTabBar();
		this._initCreationInfo();
	}

	//在此处初始化界面数据
	private _initTabBar(): void {
		let arr: ITabBarItemData[] = [
			{
				backgroundSelected: "guild/ui/guild/gonghui_img_anniu1",
				background: "guild/ui/guild/gonghui_img_anniu2",
				index: TabType.Condition,
				text: "管理设置",
			},
			{
				backgroundSelected: "guild/ui/guild/gonghui_img_anniu1",
				background: "guild/ui/guild/gonghui_img_anniu2",
				index: TabType.AvatarBg,
				text: "头像背景",
				notice: NoticeType.GuildIconCreationTab,
				noticeParams: { x: 54, y: 23, scale: 0.6 },
			},
			{
				backgroundSelected: "guild/ui/guild/gonghui_img_anniu1",
				background: "guild/ui/guild/gonghui_img_anniu2",
				index: TabType.Avatar,
				text: "头像图标",
				notice: NoticeType.GuildAvatarCreationTab,
				noticeParams: { x: 54, y: 23, scale: 0.6 },
			},
		];

		this.route_tab_bar.setData(arr);
	}

	private _initCreationInfo() {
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

	private _onTabbarSelect(index: number, data?: ITabBarItemData) {
		if (this._curType == data.index) return;

		this._curType = data.index;

		this.creation_cond_gp.active = false;
		this.avatar_gp.active = false;

		switch (this._curType) {
			case TabType.Condition: {
				this.creation_cond_gp.active = true;
				this._updateCreation();
				break;
			}
			case TabType.Avatar:
			case TabType.AvatarBg: {
				this.avatar_gp.active = true;
				this._updateList();
				break;
			}
			// case TabType.Avatar: {
			// 	this.list.scrollerView.node.active = true;
			// 	this.cur_item.active = true;
			// 	break;
			// }
		}
	}

	public initRunData() {
		super.initRunData();

		this.cur_avatar.source = "";
		this.cur_avatar_bg.source = "";

		let wordCoutLimit = JSON.parse(ConstLO.get("GuildNoticeWordCoutLimit").constValue);
		this._declarationEdt.placeholder = i18n`（点击输入内容，${wordCoutLimit}字以内）`;
		this._declarationEdt.string = this._module.getNoticeRandom();

		let routeType = this._curType == TabType.None ? TabType.Condition : this._curType;
		this.route_tab_bar.setIndex(routeType);

		this._updateBtnGray();
	}

	protected addEvents() {
		super.addEvents();
		this.btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this.confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);

		this._module.addListener(GuildModuleEventType.SelectGuildAvatar, this._onSelectGuildAvatarHandler, this);
		this._module.addListener(GuildModuleEventType.SelectGuildAvatarBg, this._onSelectGuildAvatarBgHandler, this);
		this._module.addListener(GuildModuleEventType.CreateGuildRResponse, this._onGetApplyGuildRResponseHandle, this);

		this._random_name_btn.addListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);

		NoticeMgr.Ins.registerCB(NoticeType.GuildIconCreationTab, this._checkGuildIconCreationTabRp, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildAvatarCreationTab, this._checkGuildAvatarCreationTabRp, this);

		NoticeMgr.Ins.updateNotice(NoticeType.GuildIconCreationTab);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildAvatarCreationTab);
	}

	protected removeEvents() {
		super.removeEvents();
		this.btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this.confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);

		this._module.removeListener(GuildModuleEventType.SelectGuildAvatar, this._onSelectGuildAvatarHandler, this);
		this._module.removeListener(GuildModuleEventType.SelectGuildAvatarBg, this._onSelectGuildAvatarBgHandler, this);
		this._module.removeListener(GuildModuleEventType.CreateGuildRResponse, this._onGetApplyGuildRResponseHandle, this);

		this._random_name_btn.removeListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);

		NoticeMgr.Ins.removeCB(NoticeType.GuildIconCreationTab);
		NoticeMgr.Ins.removeCB(NoticeType.GuildAvatarCreationTab);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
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

		let avatarCfg = this._curAvatarVo?.guildAvatarCfg;
		let avatarRes: GuildCondType = this._module.checkGuildAvatarUnlock(avatarCfg);

		if (avatarRes && !avatarRes.isUnlock) {
			PopMgr.Ins.show(i18n("暂未获得该图标"));
			return;
		} else if (!avatarRes) {
			PopMgr.Ins.show(i18n("请选择头像图标"));
			return;
		}

		let iconCfg = this._curAvatarBgVo?.guildIconCfg;
		let iconRes: GuildCondType = this._module.checkGuildAvatarUnlock(iconCfg);
		if (iconRes && !iconRes.isUnlock) {
			PopMgr.Ins.show(i18n("暂未获得该背景"));
			return;
		} else if (!iconRes) {
			PopMgr.Ins.show(i18n("请选择头像背景"));
			return;
		}

		let c2s: CreateGuild_Guild_C2S = new CreateGuild_Guild_C2S();
		c2s.name = this._nameEdt.string == "" ? this._nameEdt.placeholder : this._nameEdt.string;
		c2s.icon = iconCfg.icon;
		c2s.avatar = avatarCfg.avatar;

		let requireInfo: GuildRequireInfo_GameDef_S2C = new GuildRequireInfo_GameDef_S2C();
		requireInfo.agreeAll = false;
		requireInfo.requireFightCap = 0;
		requireInfo.requireLevel = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).ext.requestLevel;
		c2s.requireInfo = requireInfo;
		c2s.notice = this._declarationEdt.string;
		c2s.inviteContent = ConstLO.get("GuildDefaultInviteContent").constValue;

		PlayerModule.Ins.checkTextVaild(c2s.name, () => {
			PlayerModule.Ins.checkTextVaild(c2s.notice, () => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
					this._isNameOk = false;
					this._isNoticeOk = false;
					ChatModule.Ins.sensitiveCheck(c2s.name, this._checkNameComplete.bind(this), [c2s]);
					ChatModule.Ins.sensitiveCheck(c2s.notice, this._checkNoticeComplete.bind(this), [c2s]);
				} else {
					if (!EntityDataLoader.Ins.checkEnough([])) {
						return;
					}
					GuildProxy.Ins.CreateGuildRequest(c2s, []);
				}
			}, PerformType.CheckTextValid)
		}, PerformType.CheckTextValid)


	}

	/**
	 * 名称敏感词检测回调
	 * @param err
	 * @param context
	 * @param args
	 * @returns
	 */
	private _checkNameComplete(err: Error, context: string, args?: [CreateGuild_Guild_C2S]) {
		if (err) {
			PopMgr.Ins.show(i18n("请求失败，请重试"));
			return;
		}

		let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
		if (info?.code == 200 && info?.data?.evil_type == 100) {
			let c2s: CreateGuild_Guild_C2S = args[0];
			this._isNameOk = true;
			this._sendChange(c2s);
		} else {
			PopMgr.Ins.show(i18n("宣言存在敏感词汇，修改失败"));
		}
	}

	/**
	 * 宣言敏感词检测回调
	 * @param err
	 * @param context
	 * @param args
	 * @returns
	 */
	private _checkNoticeComplete(err: Error, context: string, args?: [CreateGuild_Guild_C2S]) {
		if (err) {
			PopMgr.Ins.show(i18n("请求失败，请重试"));
			return;
		}

		let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
		if (info?.code == 200 && info?.data?.evil_type == 100) {
			let c2s: CreateGuild_Guild_C2S = args[0];
			this._isNoticeOk = true;
			this._sendChange(c2s);
		} else {
			PopMgr.Ins.show(i18n("名称存在敏感词汇，修改失败"));
		}
	}

	/**
	 * 选中旗帜背景回调
	 * @param target
	 * @param args
	 */
	private _onSelectGuildAvatarHandler(target: GuildModule, args: [GuildAvatarSelectItemVo]) {
		if (this._curAvatarIndex != -1) {
			let itemNode: cc.Node = this.list.getItemByIndex(this._curAvatarIndex);
			if (itemNode) {
				let item = itemNode.getComponent(GuildAvatarSelectItem);
				item.select = false;
			}
		}

		let vo: GuildAvatarSelectItemVo = args[0];
		let itemNode: cc.Node = this.list.getItemByIndex(vo.index);
		let item = itemNode.getComponent(GuildAvatarSelectItem);
		item.select = true;

		this._curAvatarVo = vo;
		this._updateAvatar(vo.guildAvatarCfg, vo.index);
	}

	/**
	 * 发送请求
	 * @param c2s
	 * @returns
	 */
	private _sendChange(c2s: CreateGuild_Guild_C2S) {
		if (!this._isNameOk || !this._isNoticeOk) {
			return;
		}

		if (!EntityDataLoader.Ins.checkEnough([])) {
			return;
		}

		GuildProxy.Ins.CreateGuildRequest(c2s, []);
	}

	/**
	 * 选中旗帜图标回调
	 * @param target
	 * @param args
	 */
	private _onSelectGuildAvatarBgHandler(target: GuildModule, args: [GuildAvatarSelectItemVo]) {
		if (this._curAvatarBgIndex != -1) {
			let itemNode: cc.Node = this.list.getItemByIndex(this._curAvatarBgIndex);
			if (itemNode) {
				let item = itemNode.getComponent(GuildAvatarSelectItem);
				item.select = false;
			}
		}

		let vo: GuildAvatarSelectItemVo = args[0];
		let itemNode: cc.Node = this.list.getItemByIndex(vo.index);
		let item = itemNode.getComponent(GuildAvatarSelectItem);
		item.select = true;

		this._curAvatarBgVo = vo;
		this._updateAvatarBg(vo.guildIconCfg, vo.index);
	}

	/**创建工会回调 */
	private _onGetApplyGuildRResponseHandle() {
		PopMgr.Ins.show(i18n("创建成功"));

		// 请求基本信息
		this._module.getGuildBaseInfo();

		this.close(true);
	}

	/**随机名字 */
	private _onRandomNameBtnTouchEndHandle() {
		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;
	}

	/**
	 * 检测旗帜背景红点
	 */
	private _checkGuildIconCreationTabRp() {
		let data: { isShowed: boolean } = UserCacheMgr.Ins.getTodayData(this.GuildIconCreationTabRp);
		if (data && data.isShowed) {
			return false;
		} else {
			return true;
		}
	}

	/**
	 * 检测旗帜图标背景
	 */
	private _checkGuildAvatarCreationTabRp() {
		let data: { isShowed: boolean } = UserCacheMgr.Ins.getTodayData(this.GuildAvatarCreationTab);
		if (data && data.isShowed) {
			return false;
		} else {
			return true;
		}
	}

	public updateView(args?: any) {
		super.updateView(args);
	}

	private _updateList() {
		switch (this._curType) {
			case TabType.AvatarBg: {
				let listData: GuildAvatarSelectItemVo[] = [];

				GuildIconLO.store.foreach((id: number, cfg: GuildIconLO, index: number) => {
					let vo = new GuildAvatarSelectItemVo();
					vo.guildIconCfg = cfg;
					vo.index = index;
					if (index == this._curAvatarBgIndex) {
						vo.isSelected = true;
						this._curAvatarBgVo = vo;
						this._updateAvatarBg(cfg, index);
					} else {
						vo.isSelected = false;
					}
					listData.push(vo);
				});

				this.list.dataProvider = listData;

				let vo = { isShowed: true };
				UserCacheMgr.Ins.saveTodayData(this.GuildIconCreationTabRp, vo);

				NoticeMgr.Ins.updateNotice(NoticeType.GuildIconCreationTab);
				break;
			}
			case TabType.Avatar: {
				let listData: GuildAvatarSelectItemVo[] = [];

				GuildAvatarLO.store.foreach((id: number, cfg: GuildAvatarLO, index: number) => {
					let vo = new GuildAvatarSelectItemVo();
					vo.guildAvatarCfg = cfg;
					vo.index = index;
					if (index == this._curAvatarIndex) {
						vo.isSelected = true;
						this._curAvatarVo = vo;
						this._updateAvatar(cfg, index);
					} else {
						vo.isSelected = false;
					}
					listData.push(vo);
				});

				this.list.dataProvider = listData;

				let vo = { isShowed: true };
				UserCacheMgr.Ins.saveTodayData(this.GuildAvatarCreationTab, vo);

				NoticeMgr.Ins.updateNotice(NoticeType.GuildAvatarCreationTab);
				break;
			}
		}
	}

	/**
	 * 更新旗帜图标
	 * @param cfg
	 * @param index
	 */
	private _updateAvatar(cfg: GuildAvatarLO, index: number) {
		let resPath = cfg.avatar;
		this._curAvatarIndex = index;

		this.cur_avatar.source = `guild/ui/guild/${resPath}`;
		this.cur_avatar_bg.source = `guild/ui/guild/${this._curAvatarBgVo?.guildIconCfg?.icon}`;

		let res: GuildCondType = this._module.checkGuildAvatarUnlock(cfg);
		if (res.isUnlock) {
			if (res.dt == 0) {
				this.cur_date_lb.string = i18n("永久");
			} else {
				this.cur_date_lb.string = TimerManager.Ins.getFormatBySecond4(res.dt);
			}
		} else {
			this.cur_date_lb.string = i18n("未获得");
		}

		this._updateBtnGray();

		this.cur_name_lb.string = cfg.avatar_name;
		this.cur_cond_lb.string = res.tip;
	}

	/**
	 * 更新旗帜背景
	 * @param cfg
	 * @param index
	 */
	private _updateAvatarBg(cfg: GuildIconLO, index: number) {
		let resPath = cfg.icon;
		this._curAvatarBgIndex = index;

		this.cur_avatar.source = `guild/ui/guild/${this._curAvatarVo?.guildAvatarCfg?.avatar}`;
		this.cur_avatar_bg.source = `guild/ui/guild/${resPath}`;

		let res: GuildCondType = this._module.checkGuildAvatarUnlock(cfg);
		if (res.isUnlock) {
			if (res.dt == 0) {
				this.cur_date_lb.string = i18n("永久");
			} else {
				this.cur_date_lb.string = TimerManager.Ins.getFormatBySecond4(res.dt);
			}
		} else {
			this.cur_date_lb.string = i18n("未获得");
		}

		this._updateBtnGray();

		this.cur_name_lb.string = cfg.icon_name;
		this.cur_cond_lb.string = res.tip;
	}

	private _updateCreation() {
		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;

		let costConf = JSON.parse(ConstLO.get("CreateGuildCosts").constValue)[0];
		let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costConf[0], costConf[1]);
		this._costIconImg.source = loader.icon;
		this._costLb.string = costConf[2];
	}

	private _updateBtnGray() {
		let avatarRes: GuildCondType = this._module.checkGuildAvatarUnlock(this._curAvatarVo?.guildAvatarCfg);
		let avatarBgRes: GuildCondType = this._module.checkGuildAvatarUnlock(this._curAvatarBgVo?.guildIconCfg);
		if (avatarRes?.isUnlock && avatarBgRes?.isUnlock) {
			UIUtils.setGrey(this.confirmBtn.node, false);
		} else {
			UIUtils.setGrey(this.confirmBtn.node, true);
		}
	}

	protected onClose() {
		this._isNameOk = false;
		this._isNoticeOk = false;
		super.onClose();
	}
}
