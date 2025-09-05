import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GuildLevelUpgradeLO } from "../../config/GuildLevelUpgradeLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildInfoItemComp, GuildInfoItemCompData } from "./component/GuildInfoItemComp";
import { GuildCreationView } from "./GuildCreationView";
import { GuildMainView } from "./GuildMainView";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { List } from "../../extension/basecore/List";
import { GuildBaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { SearchGuild_Guild_C2S, EGuildPositionType_Guild_Enum, SearchGuildR_Guild_S2C } from "../../proxy/proto/GuildProto";
import { GuildBasePanel } from "./GuildBasePanel";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { GuildCreationView2 } from "./GuildCreationView2";

@RefClass
export class GuildApplicationView extends GuildBasePanel {
	private _avatarBgImg: GameSprite;
	private _avatarIconImg: GameSprite;
	private _guildLevelLb: cc.Label;
	private _guildNameLb: cc.Label;
	private _guildPlayerCountLb: cc.Label;
	private _guildFightCapLb: cc.Label;
	private _guildDescLb: cc.Label;
	private _searchContentBox: cc.EditBox;
	private _searchBtn: CommonButtonComponent;
	private _guildListView: ScrollerListComponent<GuildInfoItemCompData>;
	private _createBtn: CommonButtonComponent;
	private _backBtn: CommonButtonComponent;
	// private _clearBtn: CommonButtonComponent;
	private back_btn: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildApplicationView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._avatarBgImg = this.ResBase.getComponent("avatarBgImg", GameSprite);
		this._avatarIconImg = this.ResBase.getComponent("avatarIconImg", GameSprite);
		this._guildLevelLb = this.ResBase.getComponent("guildLevelLb", cc.Label);
		this._guildNameLb = this.ResBase.getComponent("guildNameLb", cc.Label);
		this._guildPlayerCountLb = this.ResBase.getComponent("guildPlayerCountLb", cc.Label);
		this._guildFightCapLb = this.ResBase.getComponent("guildFightCapLb", cc.Label);
		this._guildDescLb = this.ResBase.getComponent("guildDescLb", cc.Label);
		this._searchContentBox = this.ResBase.getComponent("searchContentBox", cc.EditBox);
		this._searchBtn = this.ResBase.getComponent("searchBtn", CommonButtonComponent);
		this._createBtn = this.ResBase.getComponent("createBtn", CommonButtonComponent);
		this._backBtn = this.ResBase.getComponent("backBtn", CommonButtonComponent);
		// this._clearBtn = this.ResBase.getComponent("clearBtn", CommonButtonComponent);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);

		this._guildListView = this.ResBase.getComponent("guildListView", ScrollerListComponent);
		this._guildListView.setItemComponent(GuildInfoItemComp);
	}

	public initRunData() {
		super.initRunData();
		// 进入蝶屋界面时就应该请求最新的工会数据
		this._module.getGuildBaseInfo();
	}

	protected addEvents() {
		super.addEvents();
		this._searchBtn.addListener(BtnEventType.OnTouchEnd, this._onSearchBtnTouchEndHandle, this);
		this._createBtn.addListener(BtnEventType.OnTouchEnd, this._onCreateBtnTouchEndHandle, this);
		this._backBtn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandle, this);
		// this._clearBtn.addListener(BtnEventType.OnTouchEnd, this._onClearBtnTouchEndHandle, this);
		this._searchContentBox.node.on("text-changed", this._onTextChangeHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		this._module.addListener(GuildModuleEventType.SelectGuildInfoItem, this._onSelectGuildInfoItemHandle, this);
		this._module.addListener(GuildModuleEventType.CreateGuildRResponse, this._onCreateOrJoinGuildHandle, this);
		this._module.addListener(GuildModuleEventType.SearchGuildRResponse, this._onSearchGuildRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GetGuildListRResponse, this._onGetGuildListRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GetApplyGuildRResponse, this._onGetApplyGuildRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GuildOperationCancelJoin, this.updateView, this);
		this._module.addListener(GuildModuleEventType.GuildOperationJoin, this.updateView, this);
		this._module.addListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onCreateOrJoinGuildHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._searchBtn.removeListener(BtnEventType.OnTouchEnd, this._onSearchBtnTouchEndHandle, this);
		this._createBtn.removeListener(BtnEventType.OnTouchEnd, this._onCreateBtnTouchEndHandle, this);
		this._backBtn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandle, this);
		// this._clearBtn.removeListener(BtnEventType.OnTouchEnd, this._onClearBtnTouchEndHandle, this);
		this._searchContentBox.node.off("text-changed", this._onTextChangeHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		this._module.removeListener(GuildModuleEventType.SelectGuildInfoItem, this._onSelectGuildInfoItemHandle, this);
		this._module.removeListener(GuildModuleEventType.CreateGuildRResponse, this._onCreateOrJoinGuildHandle, this);
		this._module.removeListener(GuildModuleEventType.SearchGuildRResponse, this._onSearchGuildRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GetGuildListRResponse, this._onGetGuildListRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GetApplyGuildRResponse, this._onGetApplyGuildRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationCancelJoin, this.updateView, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationJoin, this.updateView, this);
		this._module.removeListener(GuildModuleEventType.GetPlayerGuildRResponse, this._onCreateOrJoinGuildHandle, this);
	}

	/**搜索工会 */
	private _onSearchBtnTouchEndHandle() {
		if ("" == this._searchContentBox.string) {
			PopMgr.Ins.show(i18n("请输入蝶屋名称"));
			return;
		}

		let c2s: SearchGuild_Guild_C2S = new SearchGuild_Guild_C2S();
		c2s.key = this._searchContentBox.string;
		GuildProxy.Ins.SearchGuildRequest(c2s, []);
	}

	/**打开创建界面 */
	private _onCreateBtnTouchEndHandle() {
		// UIMgr.Ins.open(GuildCreationView, UILayerType.View);
		UIMgr.Ins.open(GuildCreationView2, UILayerType.View);
	}

	/**取消搜索 */
	private _onBackBtnTouchEndHandle() {
		this._updateList();
		this._updateGuildDescInfo(this._guildListView.dataProvider?.[0]?.guildInfo);
		this._backBtn.node.active = false;
		// this._clearBtn.node.active = false;
	}

	/**
	 * 选中列表中 蝶屋item 回调
	 * @param target
	 * @param args
	 */
	private _onSelectGuildInfoItemHandle(target: GuildModule, args: any[]) {
		this._guildListView.dataProvider.forEach((compData: GuildInfoItemCompData, index: number) => {
			compData.selectStatus = false;
			this._guildListView.updateItem(index, compData);
		});

		let item: GuildInfoItemComp = args[0];
		item.select = true;

		this._updateGuildDescInfo(item.data.guildInfo);
	}

	// /**清除搜索内容 */
	// private _onClearBtnTouchEndHandle() {
	// 	this._searchContentBox.string = "";
	// 	this._onBackBtnTouchEndHandle();
	// }

	/**输入框文字变化 */
	private _onTextChangeHandler() {
		// if ("" == this._searchContentBox.string) {
		// 	this._clearBtn.node.active = false;
		// 	this._onBackBtnTouchEndHandle();
		// } else {
		// 	this._clearBtn.node.active = true;
		// }
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	/**创建/加入工会回调 */
	private _onCreateOrJoinGuildHandle() {
		if (this._module.playerGuild.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
			this.close();

			UIMgr.Ins.open(GuildMainView, UILayerType.View);
		}
	}

	/**
	 * 搜索工会回调
	 * @param target
	 * @param args
	 */
	private _onSearchGuildRResponseHandle(target: GuildModule, args: any[]) {
		let s2c: SearchGuildR_Guild_S2C = args[0];
		if (null == s2c.guildList || 0 == s2c.guildList.length) {
			PopMgr.Ins.show(i18n("蝶屋不存在"));
			return;
		}
		this._backBtn.node.active = true;
		this._createBtn.node.x = -156.8;
		this._updateGuildDescInfo(s2c.guildList.get(0));

		let guildInfo: GuildBaseInfo_GameDef_S2C = s2c.guildList.get(0);
		let dataList: GuildInfoItemCompData[] = [];
		let compData: GuildInfoItemCompData = {
			guildInfo: guildInfo,
			applied: this._module.isApplied(guildInfo.id),
			selectStatus: true,
			index: 0,
		};
		dataList.push(compData);
		this._guildListView.dataProvider = dataList;
	}

	private _onGetGuildListRResponseHandle() {
		this.updateView();
	}

	private _onGetApplyGuildRResponseHandle() {
		this.updateView();
	}

	public updateView(args?: any) {
		super.updateView(args);

		// this._clearBtn.node.active = false;
		this._backBtn.node.active = false;
		this._createBtn.node.x = 0;
		this._updateList();

		this._updateGuildDescInfo(this._guildListView.dataProvider[0]?.guildInfo);
	}

	/**
	 * 更新列表信息
	 */
	private _updateList() {
		let dataList: GuildInfoItemCompData[] = [];
		// 已申请的工会  战力从高往低排序
		let appliedList: List<GuildBaseInfo_GameDef_S2C> = this._module.myselfApplicationList.clone().sort((guild01: GuildBaseInfo_GameDef_S2C, guild02: GuildBaseInfo_GameDef_S2C) => {
			if (guild01.level != guild02.level) {
				return guild02.level - guild01.level;
			}
			return guild02.fightCap - guild01.fightCap;
		});
		// 未申请的工会  战力从高往低排序
		let notApply: List<GuildBaseInfo_GameDef_S2C> = this._module.guildInfo.clone().sort((guild01: GuildBaseInfo_GameDef_S2C, guild02: GuildBaseInfo_GameDef_S2C) => {
			if (guild01.level != guild02.level) {
				return guild02.level - guild01.level;
			}
			return guild02.fightCap - guild01.fightCap;
		});
		let tempGuildInfos: List<GuildBaseInfo_GameDef_S2C> = appliedList.concat(notApply);
		tempGuildInfos.forEach((info: GuildBaseInfo_GameDef_S2C, index: number) => {
			let dataTemp: GuildInfoItemCompData = {
				guildInfo: info,
				applied: this._module.isApplied(info.id),
				selectStatus: index === 0 ? true : false,
				index: index,
			};
			dataList.push(dataTemp);
		});
		this._guildListView.dataProvider = dataList;
	}

	/**
	 * 更新顶部蝶屋描述信息
	 */
	private _updateGuildDescInfo(info: GuildBaseInfo_GameDef_S2C) {
		if (null == info) {
			return;
		}
		let guildUpgradeConf: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(info.level);
		this._guildLevelLb.string = "[" + info.level + "]";
		this._guildNameLb.string = info.name + "";
		this._guildPlayerCountLb.string = `${info.num}/${guildUpgradeConf.mLimit}`;
		this._guildFightCapLb.string = NumberFormatUtils.formatNumStyle1(info.fightCap);
		this._setGuildDesc(info.notice);
		this._avatarIconImg.source = info.avatar ? `guild/ui/guild/${info.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		this._avatarBgImg.source = info.icon ? `guild/ui/guild/${info.icon}` : "guild/ui/guild/gonghui_img_tuan1";
	}

	private _setGuildDesc(notice: string) {
		if (notice == "" || notice == null) {
			notice = i18n("这个蝶屋长很懒什么都没留下。");
		}
		this._guildDescLb.string = notice;
	}
}
