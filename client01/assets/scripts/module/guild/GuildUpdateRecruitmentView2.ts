import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { GuildAvatarLO } from "../../config/GuildAvatarLO";
import { GuildIconLO } from "../../config/GuildIconLO";
import { GuildRandomNameLO } from "../../config/GuildRandomNameLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GuildRequireInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ModifyRequire_Guild_C2S, ChangeAvatar_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildAvatarSelectItem } from "./component/GuildAvatarSelectItem";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildUpdateNoticeView } from "./GuildUpdateNoticeView";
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
export class GuildUpdateRecruitmentView2 extends GuildBasePanel {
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
	private guild_desc_lb: cc.Label;
	private changeNoticeBtn: CommonButtonComponent;
	private btn_close: CommonButtonComponent;
	private checkTypePageView: cc.PageView;
	private checkLeftbtn: CommonButtonComponent;
	private checkRightbtn: CommonButtonComponent;
	private applyFightCapGp: cc.Node;
	private applyFightCapEdt: cc.EditBox;
	private confirmBtn: CommonButtonComponent;
	private creation_cond_gp: cc.Node;

	// 审核条件
	private _requireInfo: GuildRequireInfo_GameDef_S2C;
	// 当前选中页签
	private _curType: TabType = TabType.None;
	// 当前选中的旗帜背景
	private _curAvatarBgIndex: number = -1;
	// 当前选中的旗帜图标
	private _curAvatarIndex: number = -1;
	// 蝶屋名前缀库
	private _guildAdjective: List<string> = new List<string>();
	// 蝶屋名后缀库
	private _guildNoun: List<string> = new List<string>();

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
		this.guild_desc_lb = this.ResBase.getComponent("guild_desc_lb", cc.Label);
		this.changeNoticeBtn = this.ResBase.getComponent("changeNoticeBtn", CommonButtonComponent);
		this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this.checkTypePageView = this.ResBase.getComponent("checkTypePageView", cc.PageView);
		this.checkLeftbtn = this.ResBase.getComponent("checkLeftbtn", CommonButtonComponent);
		this.checkRightbtn = this.ResBase.getComponent("checkRightbtn", CommonButtonComponent);
		this.applyFightCapGp = this.ResBase.getNode("applyFightCapGp");
		this.applyFightCapEdt = this.ResBase.getComponent("applyFightCapEdt", cc.EditBox);
		this.confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
		this.creation_cond_gp = this.ResBase.getNode("creation_cond_gp");
		this.creation_cond_gp.active = false;

		this.confirmBtn.label.string = i18n("修改");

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
			},
			{
				backgroundSelected: "guild/ui/guild/gonghui_img_anniu1",
				background: "guild/ui/guild/gonghui_img_anniu2",
				index: TabType.Avatar,
				text: "头像图标",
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

		this.cond_gp.active = false;
		this.avatar_gp.active = false;

		switch (this._curType) {
			case TabType.Condition: {
				this.cond_gp.active = true;
				this._updateCondAndDesc();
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

		let originalRequireInfo: GuildRequireInfo_GameDef_S2C = this._module.playerGuildDetail?.guild?.requireInfo;
		this._requireInfo = new GuildRequireInfo_GameDef_S2C();
		this._requireInfo.agreeAll = originalRequireInfo.agreeAll;
		this._requireInfo.requireFightCap = originalRequireInfo.requireFightCap;
		this._requireInfo.requireLevel = originalRequireInfo.requireLevel;

		let routeType = this._curType == TabType.None ? TabType.Condition : this._curType;
		this.route_tab_bar.setIndex(routeType);
	}

	protected addEvents() {
		super.addEvents();
		this.changeNoticeBtn.addListener(BtnEventType.OnTouchEnd, this._onChangeNoticeBtnTouchEndHandle, this);
		this.btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this.confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this.checkLeftbtn.addListener(BtnEventType.OnTouchEnd, this._onCheckLeftbtnTouchEndHandle, this);
		this.checkRightbtn.addListener(BtnEventType.OnTouchEnd, this._onCheckRightbtnTouchEndHandle, this);
		this.checkTypePageView.node.on(cc.Node.EventType.TOUCH_CANCEL, this._changeCheckTypeHandle, this);
		this.checkTypePageView.node.on(cc.Node.EventType.TOUCH_END, this._changeCheckTypeHandle, this);

		this._module.addListener(GuildModuleEventType.ChangeAvatarRResponse, this._onChangeSuccessHandler, this);
		this._module.addListener(GuildModuleEventType.ModifyRequireRResponse, this._onChangeSuccessHandler, this);
		this._module.addListener(GuildModuleEventType.SelectGuildAvatar, this._onSelectGuildAvatarHandler, this);
		this._module.addListener(GuildModuleEventType.SelectGuildAvatarBg, this._onSelectGuildAvatarBgHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.changeNoticeBtn.removeListener(BtnEventType.OnTouchEnd, this._onChangeNoticeBtnTouchEndHandle, this);
		this.btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this.confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this.checkLeftbtn.removeListener(BtnEventType.OnTouchEnd, this._onCheckLeftbtnTouchEndHandle, this);
		this.checkRightbtn.removeListener(BtnEventType.OnTouchEnd, this._onCheckRightbtnTouchEndHandle, this);
		this.checkTypePageView.node.off(cc.Node.EventType.TOUCH_CANCEL, this._changeCheckTypeHandle, this);
		this.checkTypePageView.node.off(cc.Node.EventType.TOUCH_END, this._changeCheckTypeHandle, this);

		this._module.removeListener(GuildModuleEventType.ChangeAvatarRResponse, this._onChangeSuccessHandler, this);
		this._module.removeListener(GuildModuleEventType.ModifyRequireRResponse, this._onChangeSuccessHandler, this);
		this._module.removeListener(GuildModuleEventType.SelectGuildAvatar, this._onSelectGuildAvatarHandler, this);
		this._module.removeListener(GuildModuleEventType.SelectGuildAvatarBg, this._onSelectGuildAvatarBgHandler, this);
	}

	private _onChangeNoticeBtnTouchEndHandle() {
		UIMgr.Ins.open(GuildUpdateNoticeView, UILayerType.View);
	}

	/**
	 * 切审核类型
	 * index: 0 => 需要验证审批
	 * index: 1 => 允许任何人加入
	 * */
	private _changeCheckTypeHandle() {
		switch (this.checkTypePageView.getCurrentPageIndex()) {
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

	/**审核向左 */
	private _onCheckLeftbtnTouchEndHandle() {
		let curPageIndex = this.checkTypePageView.getCurrentPageIndex();
		this.checkTypePageView.setCurrentPageIndex(--curPageIndex);
		this._changeCheckTypeHandle();
	}

	/**审核向右 */
	private _onCheckRightbtnTouchEndHandle() {
		let curPageIndex = this.checkTypePageView.getCurrentPageIndex();
		this.checkTypePageView.setCurrentPageIndex(++curPageIndex);
		this._changeCheckTypeHandle();
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		switch (this._curType) {
			case TabType.Condition: {
				// let wordCoutLimit = JSON.parse(ConstLO.get("GuildRecruitingWordCoutLimit").constValue);
				// if (this._recruitmentEdt.string.length > wordCoutLimit) {
				// 	PopMgr.Ins.show(`字数不得超过${wordCoutLimit}个`);
				// 	return;
				// }
				switch (this.checkTypePageView.getCurrentPageIndex()) {
					case 0: {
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

						this._requireInfo.agreeAll = false;
						break;
					}
					case 1: {
						this._requireInfo.agreeAll = true;
						break;
					}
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
				break;
			}
			case TabType.Avatar: {
				let avatarCfg = this.list.getItemByIndex(this._curAvatarIndex).getComponent(GuildAvatarSelectItem).data.guildAvatarCfg;
				let avatarRes: GuildCondType = this._module.checkGuildAvatarUnlock(avatarCfg);

				if (!avatarRes.isUnlock) {
					PopMgr.Ins.show(i18n("暂未获得该头像图标，请重新选择其他头像图标"));
					return;
				}

				let guild = this._module.playerGuildDetail.guild;

				// 修改头像
				let changeAvatarC2s: ChangeAvatar_Guild_C2S = new ChangeAvatar_Guild_C2S();
				changeAvatarC2s.icon = guild.icon;
				changeAvatarC2s.avatar = avatarCfg.avatar;
				GuildProxy.Ins.ChangeAvatarRequest(changeAvatarC2s, []);

				break;
			}
			case TabType.AvatarBg: {
				let iconCfg = this.list.getItemByIndex(this._curAvatarBgIndex).getComponent(GuildAvatarSelectItem).data.guildIconCfg;

				let iconRes: GuildCondType = this._module.checkGuildAvatarUnlock(iconCfg);
				if (!iconRes.isUnlock) {
					PopMgr.Ins.show(i18n("暂未获得该头像背景，请重新选择其他头像背景"));
					return;
				}

				let guild = this._module.playerGuildDetail.guild;

				// 修改头像
				let changeAvatarC2s: ChangeAvatar_Guild_C2S = new ChangeAvatar_Guild_C2S();
				changeAvatarC2s.icon = iconCfg.icon;
				changeAvatarC2s.avatar = guild.avatar;
				GuildProxy.Ins.ChangeAvatarRequest(changeAvatarC2s, []);
				break;
			}
			// case TabType.Avatar: {
			// 	this.list.scrollerView.node.active = true;
			// 	this.cur_item.active = true;
			// 	break;
			// }
		}
	}

	/**
	 * 修改完成回调
	 */
	private _onChangeSuccessHandler() {
		PopMgr.Ins.show(i18n`修改成功`);

		let curType = this._curType;
		this._curType = TabType.None;
		this.route_tab_bar.setIndex(curType);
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

		this._updateAvatar(vo.guildAvatarCfg, vo.index);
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

		this._updateAvatarBg(vo.guildIconCfg, vo.index);
	}

	public updateView(args?: any) {
		super.updateView(args);

		// let guild = this._module.playerGuildDetail?.guild;

		// // this.applyFightCapEdt.string = guild.requireInfo.requireFightCap + "";

		// // // let wordCoutLimit = JSON.parse(ConstLO.get("GuildRecruitingWordCoutLimit").constValue);
		// // // this._recruitmentEdt.maxLength = wordCoutLimit;
		// // // this._recruitmentEdt.placeholder = `${guild.name}，欢迎各英豪加入一起玩耍哦~`;
		// // // this._recruitmentEdt.string = guild.inviteContent;

		// // this.cur_avatar_bg.source = guild.avatar ? `guild/ui/guild/${guild.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		// // this.cur_avatar.source = guild.icon ? `guild/ui/guild/${guild.icon}` : "guild/ui/guild/gonghui_img_tuan1";

		// if (guild.requireInfo.agreeAll) {
		// 	this.checkTypePageView.setCurrentPageIndex(1);
		// } else {
		// 	this.checkTypePageView.setCurrentPageIndex(0);
		// }

		// this.guild_desc_lb.string = guild.notice;
	}

	private _updateList() {
		let guild = this._module.playerGuildDetail?.guild;

		switch (this._curType) {
			case TabType.AvatarBg: {
				let listData: GuildAvatarSelectItemVo[] = [];

				GuildIconLO.store.foreach((id: number, cfg: GuildIconLO, index: number) => {
					let vo = new GuildAvatarSelectItemVo();
					vo.guildIconCfg = cfg;
					vo.index = index;
					if (index == this._curAvatarBgIndex || guild.icon == cfg.icon) {
						vo.isSelected = true;
						this._updateAvatarBg(cfg, index);
					} else {
						vo.isSelected = false;
					}
					listData.push(vo);
				});

				this.list.dataProvider = listData;
				break;
			}
			case TabType.Avatar: {
				let listData: GuildAvatarSelectItemVo[] = [];

				GuildAvatarLO.store.foreach((id: number, cfg: GuildAvatarLO, index: number) => {
					let vo = new GuildAvatarSelectItemVo();
					vo.guildAvatarCfg = cfg;
					vo.index = index;
					if (index == this._curAvatarIndex || guild.avatar == cfg.avatar) {
						vo.isSelected = true;
						this._updateAvatar(cfg, index);
					} else {
						vo.isSelected = false;
					}
					listData.push(vo);
				});

				this.list.dataProvider = listData;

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

		let guild = this._module.playerGuildDetail.guild;

		this.cur_avatar.source = `guild/ui/guild/${resPath}`;
		this.cur_avatar_bg.source = `guild/ui/guild/${guild.icon}`;

		let res: GuildCondType = this._module.checkGuildAvatarUnlock(cfg);
		if (res.isUnlock) {
			UIUtils.setGrey(this.confirmBtn.node, false);
			if (res.dt == 0) {
				this.cur_date_lb.string = i18n("永久");
			} else {
				this.cur_date_lb.string = TimerManager.Ins.getFormatBySecond4(res.dt);
			}
		} else {
			this.cur_date_lb.string = i18n("未获得");
			UIUtils.setGrey(this.confirmBtn.node, true);
		}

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

		let guild = this._module.playerGuildDetail.guild;

		this.cur_avatar.source = `guild/ui/guild/${guild.avatar}`;
		this.cur_avatar_bg.source = `guild/ui/guild/${resPath}`;

		let res: GuildCondType = this._module.checkGuildAvatarUnlock(cfg);
		if (res.isUnlock) {
			UIUtils.setGrey(this.confirmBtn.node, false);

			if (res.dt == 0) {
				this.cur_date_lb.string = i18n("永久");
			} else {
				this.cur_date_lb.string = TimerManager.Ins.getFormatBySecond4(res.dt);
			}
		} else {
			this.cur_date_lb.string = i18n("未获得");
			UIUtils.setGrey(this.confirmBtn.node, true);
		}

		this.cur_name_lb.string = cfg.icon_name;
		this.cur_cond_lb.string = res.tip;
	}

	/**
	 * 更新加入条件以及公会公告
	 */
	private _updateCondAndDesc() {
		let guild = this._module.playerGuildDetail.guild;
		if (guild.requireInfo.agreeAll) {
			this.checkTypePageView.setCurrentPageIndex(1);
		} else {
			this.checkTypePageView.setCurrentPageIndex(0);
		}

		this._changeCheckTypeHandle();
		if(guild.notice){
			this.guild_desc_lb.string = guild.notice;
		}

	}
}
