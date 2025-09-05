import { ListView } from "../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { GuildSkillLO } from "../../config/GuildSkillLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GuildSkillProxy } from "../../proxy/proxy/GuildSkillProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { AttrItemForXLZXComp, AttrItemForXLZXCompData } from "./component/AttrItemForXLZXComp";
import { SkillItemForXLZXComp, SkillItemForXLZXCompData } from "./component/SkillItemForXLZXComp";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { GuildSkillResetLO } from "../../config/GuildSkillResetLO";
import { LearnGuildSkill_GuildSkill_C2S, ResetGuildSkill_GuildSkill_C2S } from "../../proxy/proto/GuildSkillProto";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { CommonIconWithNumComponent, ICommonIconWithNumData } from "../common/component/CommonIconWithNumComponent";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { EntityGetWayType } from "../common/entites/types/EntityGetWayType";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { CircleProgressBar, CircleProgressBarData } from "../common/CircleProgressBar";
import { UIUtils } from "../../core/utils/UIUtils";
import { NoticeType } from "../notice/NoticeType";
import { WalletModule } from "../wallet/WalletModule";
import { CommonResetView, CommonResetViewData } from "../common/view/CommonResetView";
import { IEntityData } from "../common/entites/base/IEntityData";
import { GameSpine } from "../../extension/game/GameSpine";
import { NoticeMgr } from "../notice/NoticeMgr";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";

enum SkillGradeType {
	Junior,
	Superior,
}

/**
 * 训练基地界面
 */
@RefClass
export class GuildTrainingCenterView extends GuildBasePanel {
	private static skillItemCount: number = 15;
	private static UpLevelMaxNum: number = 5;

	private _btnClose: CommonButtonComponent;
	private bg_effect: GameSpine;
	private _skillItem1: SkillItemForXLZXComp;
	private _skillItem2: SkillItemForXLZXComp;
	private _skillItem3: SkillItemForXLZXComp;
	private _skillItem4: SkillItemForXLZXComp;
	private _skillItem5: SkillItemForXLZXComp;
	private _skillItem6: SkillItemForXLZXComp;
	private _skillItem7: SkillItemForXLZXComp;
	private _skillItem8: SkillItemForXLZXComp;
	private _skillItem9: SkillItemForXLZXComp;
	private _skillItem10: SkillItemForXLZXComp;
	private _skillItem11: SkillItemForXLZXComp;
	private _skillItem12: SkillItemForXLZXComp;
	private _skillItem13: SkillItemForXLZXComp;
	private _skillItem14: SkillItemForXLZXComp;
	private _skillItem15: SkillItemForXLZXComp;
	private _bottomTabbar: TabBarComponent;
	private _progressBar: CircleProgressBar;
	private _skillNameLb: cc.Label;
	private _attrGp: ListView;
	// private _resourceBar: ResourseBarComponent;
	private _upgradeBtn: CommonButtonComponent;
	private _conditionLb: cc.Node;
	private _commonIconWithNumH: cc.Node;
	private _costGp: cc.Node;
	private _cannotUpgradeTipLb: cc.Node;
	private _cannotUpgradeTipImg: cc.Node;
	private _resetBtn: CommonButtonComponent;
	private professionLb: cc.Label;
	private top_bg_img: GameSprite;
	private pro_img: GameSprite;
	// private red_point_node: cc.Node;
	private route_tab_bar: TabBarComponent;

	private _module: GuildModule = GuildModule.Ins;
	private _itemList: List<SkillItemForXLZXComp> = new List<SkillItemForXLZXComp>();

	// 当前选中的职业
	private _curSelectProType: HeroProfessionType_Hero_Enum = HeroProfessionType_Hero_Enum.Common;
	// 当前选中的技能类型，默认选中第一个
	private _curSelectSkillType: number = 1;
	// 缓存重置奖励信息
	private _resetInfoCache: { conf: GuildSkillResetLO; resetReward: IEntityData[] } = { conf: null, resetReward: [] };
	// 特效原始位置
	private _effOriginPos: cc.Vec3 = null;
	// 当前选中的级别(初级、高级)
	private _curSelectGrade: number = -1;
	// 当前可升等级
	private _upLevelNum: number = 0;
	// 记录升级所需消耗
	private _costCfgList: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>();

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildTrainingCenterView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btnClose = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this.bg_effect = this.ResBase.getComponent("bg_effect", GameSpine);
		this._effOriginPos = this.bg_effect.node.position;
		for (let i = 1; i <= GuildTrainingCenterView.skillItemCount; i++) {
			this[`_skillItem${i}`] = this.ResBase.getComponent(`skillItem${i}`, SkillItemForXLZXComp);
			this._itemList.push(this[`_skillItem${i}`]);
		}
		this._bottomTabbar = this.ResBase.getComponent("bottomTabbar", TabBarComponent);
		this._progressBar = this.ResBase.getComponent("progressBar", CircleProgressBar);
		this._skillNameLb = this.ResBase.getComponent("skillNameLb", cc.Label);
		// this._resourceBar = this.ResBase.getComponent("resourceBar", ResourseBarComponent);
		this._upgradeBtn = this.ResBase.getComponent("upgradeBtn", CommonButtonComponent);
		this._conditionLb = this.ResBase.getNode("conditionLb");
		this._costGp = this.ResBase.getNode("costGp");
		this._cannotUpgradeTipLb = this.ResBase.getNode("cannotUpgradeTipLb");
		this._cannotUpgradeTipImg = this.ResBase.getNode("cannotUpgradeTipImg");
		this._resetBtn = this.ResBase.getComponent("resetBtn", CommonButtonComponent);

		this._commonIconWithNumH = this.ResBase.getNode("commonIconWithNumH");
		this._commonIconWithNumH.removeFromParent();
		this._attrGp = this.ResBase.getComponent("attrGp", ListView);
		this._attrGp.setItemComponent(AttrItemForXLZXComp);

		this.professionLb = this.ResBase.getComponent("professionLb", cc.Label);
		this.top_bg_img = this.ResBase.getComponent("top_bg_img", GameSprite);
		this.pro_img = this.ResBase.getComponent("pro_img", GameSprite);

		// this.red_point_node = this.ResBase.getNode("red_point_node");
		this.route_tab_bar = this.ResBase.getComponent("tab_bar", TabBarComponent);

		this.root.y += DeviceUtils.Ins.statusBarHeight / 2;

	}

	/**
	 * 初始化页签
	 */
	private _initTabbar() {
		let data: ITabBarItemData[] = [
			{
				//战士
				text: "战士",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_zhanshi2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_zhanshi21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Warrior,
				notice: NoticeType.GuildWarriorSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
			{
				//坦克
				text: "坦克",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_tanke2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_tanke21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Enchanter,
				notice: NoticeType.GuildEnchanterSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
			{
				//刺客
				text: "刺客",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_cike2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_cike21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Assassinator,
				notice: NoticeType.GuildAssassinatorSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
			{
				//法师
				text: "法师",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fashi2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fashi21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Pastor,
				notice: NoticeType.GuildPastorSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
			{
				//辅助
				text: "辅助",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fuzhu2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fuzhu21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Assistor,
				notice: NoticeType.GuildAssistorSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
			{
				//射手
				text: "射手",
				icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_sheshou2"),
				iconSelect: ResPathUtils.getCommonTexturePath("profession/jspy_icon_sheshou21"),
				background: "guild/ui/guildSkill/kjzx_img_yeqian2",
				backgroundSelected: "guild/ui/guildSkill/kjzx_img_yeqian1",
				index: HeroProfessionType_Hero_Enum.Shooter,
				notice: NoticeType.GuildShooterSkill,
				noticeParams: {
					scale: 0.8,
					x: 40,
					y: 38,
				},
			},
		];

		data = data.reverse();
		this._bottomTabbar.setData(data);
		this._bottomTabbar.onItemSelectCallback = this.onTabbarTap.bind(this);

		let arr: ITabBarItemData[] = [
			{
				background: "guild/ui/guildSkill/kjzx_btn_lan",
				backgroundSelected: "guild/ui/guildSkill/kjzx_btn_huang",
				index: 0,
				text: "初 级",
				notice: NoticeType.GuildJuniorTab,
				noticeParams: {
					scale: 0.8,
					x: 0,
					y: 0,
				},
			},
			{
				background: "guild/ui/guildSkill/kjzx_btn_lan",
				backgroundSelected: "guild/ui/guildSkill/kjzx_btn_huang",
				index: 1,
				text: "高 级",
				notice: NoticeType.GuildSuperiorTab,
				noticeParams: {
					scale: 0.8,
					x: 0,
					y: 0,
				},
			},
		];

		this.route_tab_bar.setData(arr);
		this.route_tab_bar.onItemSelectCallback = this._onTabbarSelect.bind(this);
	}

	private _onTabbarSelect(index: number, data?: ITabBarItemData) {
		if (this._curSelectGrade == data.index) return;

		this._curSelectGrade = data.index;

		this._switchGrade();
	}

	public initRunData() {
		super.initRunData();
		this._initTabbar();

		if (!this._module.skillList) {
			GuildSkillProxy.Ins.GetGuildSkillInfoRequest([]);
			return;
		}

		this.route_tab_bar.setIndex(SkillGradeType.Junior);
	}

	protected addEvents() {
		super.addEvents();
		this._btnClose.addListener(BtnEventType.OnTouchEnd, this._onBtnCloseTouchEndHandle, this);
		this._upgradeBtn.addListener(BtnEventType.OnTouchEnd, this._onUpgradeBtnTouchEndHandle, this);
		this._resetBtn.addListener(BtnEventType.OnTouchEnd, this._onResetBtnTouchEndHandle, this);
		this._module.addListener(GuildModuleEventType.GetGuildSkillInfoRResponse, this._onGetGuildSkillInfoRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.SelectSkillItemForXLZX, this._onSelectSkillItemForXLZXHandle, this);
		this._module.addListener(GuildModuleEventType.LearnGuildSkillRResponse, this._onLearnGuildSkillRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.ResetGuildSkillRResponse, this._onResetGuildSkillRResponseHandler, this);

		NoticeMgr.Ins.registerCB(NoticeType.GuildJuniorTab, this._updateTabRedPoint, this);
		NoticeMgr.Ins.registerCB(NoticeType.GuildSuperiorTab, this._updateTabRedPoint, this);

		NoticeMgr.Ins.updateNotice(NoticeType.GuildJuniorTab, { curSelectProType: this._curSelectProType, grade: SkillGradeType.Junior });
		NoticeMgr.Ins.updateNotice(NoticeType.GuildSuperiorTab, { curSelectProType: this._curSelectProType, grade: SkillGradeType.Superior });

		// 监听材料变化
		this._module?.guildSkillCfg
			?.getValueByIndex(0)
			?.getValueByIndex(0)
			?.getValueByIndex(0)
			?.costs.entites.forEach((loader: IEntityDataLoader) => {
				WalletModule.Ins.addListener(loader.code, this._matUpdateHandler, this);
			});
	}

	protected removeEvents() {
		super.removeEvents();
		this._btnClose.removeListener(BtnEventType.OnTouchEnd, this._onBtnCloseTouchEndHandle, this);
		this._upgradeBtn.removeListener(BtnEventType.OnTouchEnd, this._onUpgradeBtnTouchEndHandle, this);
		this._resetBtn.removeListener(BtnEventType.OnTouchEnd, this._onResetBtnTouchEndHandle, this);
		this._module.removeListener(GuildModuleEventType.GetGuildSkillInfoRResponse, this._onGetGuildSkillInfoRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.SelectSkillItemForXLZX, this._onSelectSkillItemForXLZXHandle, this);
		this._module.removeListener(GuildModuleEventType.LearnGuildSkillRResponse, this._onLearnGuildSkillRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.ResetGuildSkillRResponse, this._onResetGuildSkillRResponseHandler, this);

		NoticeMgr.Ins.removeCB(NoticeType.GuildJuniorTab);
		NoticeMgr.Ins.removeCB(NoticeType.GuildSuperiorTab);

		// 监听材料变化
		this._module.guildSkillCfg
			?.getValueByIndex(0)
			?.getValueByIndex(0)
			?.getValueByIndex(0)
			?.costs.entites.forEach((loader: IEntityDataLoader) => {
				WalletModule.Ins.removeListener(loader.code, this._matUpdateHandler, this);
			});
	}

	private _onBtnCloseTouchEndHandle() {
		this.close();
	}

	private _onUpgradeBtnTouchEndHandle() {
		let selectItem = this._itemList.get(this._curSelectSkillType - 1);
		if (null == selectItem.data) {
			return;
		}
		// let curLevel = selectItem.data.curLevel;
		let curLevel = this._module.getSkillLevel(this._curSelectProType, selectItem.data.skillCfg.type);

		let nextConfig: GuildSkillLO = this._module.guildSkillCfg
			.getValue(this._curSelectProType)
			.getValue(this._curSelectSkillType)
			.getValue(curLevel + 1);

		if (!nextConfig) {
			return;
		}

		// 判断消耗是否足够
		// if (!this._module.checkEnough(nextConfig, true, EntityGetWayType.Text)) {
		// 	return;
		// }
		let costs = [];
		this._costCfgList.foreach((type: number, nums: Dictionary<number, number>) => {
			nums.foreach((code: number, num: number) => {
				costs.push([type, code, num]);
			});
		});

		if (!EntityDataLoader.Ins.checkEnough(costs, true)) {
			return;
		}

		if (selectItem?.data && this._module.getSkillLevel(this._curSelectProType, selectItem.data.skillCfg.type) == 0 && !selectItem.data.canActive) {
			PopMgr.Ins.show(i18n("解锁条件不足"));
			return;
		}

		let c2s: LearnGuildSkill_GuildSkill_C2S = new LearnGuildSkill_GuildSkill_C2S();
		c2s.professionType = this._curSelectProType;
		c2s.type = this._curSelectSkillType;
		c2s.num = this._upLevelNum;
		GuildSkillProxy.Ins.LearnGuildSkillRequest(c2s, [c2s]);
	}

	/**
	 * 重置
	 */
	private _onResetBtnTouchEndHandle() {
		if (!this._resetInfoCache.conf || this._resetInfoCache.resetReward.length <= 0) {
			return;
		}

		let conf = this._resetInfoCache.conf;

		let vo: CommonResetViewData = {
			tip: i18n("<color=#262630>资源100%返还，该职业的所有集训等级将会被重置</color>"),
			cost: conf?.costs?.entites?.get(0),
			reward: this._resetInfoCache.resetReward,
			confirmCB: () => {
				let c2s: ResetGuildSkill_GuildSkill_C2S = new ResetGuildSkill_GuildSkill_C2S();
				c2s.professionType = this._curSelectProType;
				GuildSkillProxy.Ins.ResetGuildSkillRequest(c2s, []);
			},
		};

		UIMgr.Ins.open(CommonResetView, UILayerType.View, vo);
	}

	/**
	 * 获取技能信息回调
	 */
	private _onGetGuildSkillInfoRResponseHandle() {
		this.initRunData();
	}

	/**
	 * 选中技能item
	 * @param target
	 * @param args
	 */
	private _onSelectSkillItemForXLZXHandle(target: GuildModule, args: any[]) {
		this._itemList.forEach((item: SkillItemForXLZXComp) => {
			item && (item.select = false);
		});
		let skillItem: SkillItemForXLZXComp = args[0];
		this._chooseItem(skillItem);
	}

	private _proMap2EffName = {
		[HeroProfessionType_Hero_Enum.Warrior]: "ui_xunlianjidi_zs",
		[HeroProfessionType_Hero_Enum.Enchanter]: "ui_xunlianjidi_tk",
		[HeroProfessionType_Hero_Enum.Assassinator]: "ui_xunlianjidi_ck",
		[HeroProfessionType_Hero_Enum.Pastor]: "ui_xunlianjidi_fs",
		[HeroProfessionType_Hero_Enum.Assistor]: "ui_xunlianjidi_fz",
		[HeroProfessionType_Hero_Enum.Shooter]: "ui_xunlianjidi_ss",
	};

	/**
	 * 升级蝶屋技能回调
	 */
	private _onLearnGuildSkillRResponseHandle() {
		this.updateView();
		// 2024年8月7日 屏蔽动画

		// let effName = this._proMap2EffName[this._curSelectProType];
		// let effPath = `guild/spine/${effName}/${effName}`;

		// this.bg_effect.source = effPath;
		// this.bg_effect.play(effName, true, true);
		// this.bg_effect.node.active = true;

		// this.bg_effect.setCompleteListener(() => {
		// 	this.bg_effect.setCompleteListener(null);
		// 	this.bg_effect.node.active = false;
		// });
	}

	private _onResetGuildSkillRResponseHandler() {
		this.updateView();
	}

	/**
	 * 升级材料更新
	 */
	private _matUpdateHandler() {
		this._updateCost();
		this._updateBottomContent();
	}

	private _switchGrade() {
		switch (this._curSelectGrade) {
			case SkillGradeType.Junior: {
				this._curSelectSkillType = 1;
				break;
			}
			case SkillGradeType.Superior: {
				this._curSelectSkillType = GuildModule.JuniorMaxType + 1;
				break;
			}
		}

		let proType = this._curSelectProType == HeroProfessionType_Hero_Enum.Common ? HeroProfessionType_Hero_Enum.Warrior : this._curSelectProType;
		this._bottomTabbar.setIndex(proType);
		this.onTabbarTap(proType);

		this._updateJuniorContent();
	}

	/**
	 * 选中页签
	 * @param index
	 */
	public onTabbarTap(index: HeroProfessionType_Hero_Enum) {
		this._curSelectProType = index;

		switch (this._curSelectGrade) {
			case SkillGradeType.Junior: {
				this.top_bg_img.source = "guild/ui/kjzx_img_bghui1";
				this.pro_img.scale = 1;
				this.pro_img.node.y = 11;
				this.bg_effect.node.scale = 1;
				// this.bg_effect.node.y = this._effOriginPos.y;
				this._effOriginPos.y = -222;
				this._progressBar.node.opacity = 255;
				break;
			}
			case SkillGradeType.Superior: {
				this.top_bg_img.source = "guild/ui/kjzx_img_bghui2";
				this.pro_img.scale = 0.8;
				this.pro_img.node.y = -15;
				this.bg_effect.node.scale = 0.8;
				this._effOriginPos.y = -204;
				// this.bg_effect.node.y = -200;
				this._progressBar.node.opacity = 0;
				break;
			}
		}
		this._updateJuniorBg();
		this.updateView();
	}

	private _updateJuniorBg() {
		this.bg_effect.node.active = false;
		this.bg_effect.setCompleteListener(null);
		this.bg_effect.node.active = false;
		switch (this._curSelectProType) {
			//战士
			case HeroProfessionType_Hero_Enum.Warrior: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xffa9b5);
				this.professionLb.string = i18n("战士");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_zhanshi" : "guild/ui/kjzx_img_bghui1";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_ttzhanshi";
				this.bg_effect.node.setPosition(this._effOriginPos.x - 1, this._effOriginPos.y - 1);
				break;
			}
			//坦克
			case HeroProfessionType_Hero_Enum.Enchanter: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xffe7a9);
				this.professionLb.string = i18n("坦克");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_tanke" : "guild/ui/kjzx_img_bghui2";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_tttanke";
				this.bg_effect.node.setPosition(this._effOriginPos.x - 2, this._effOriginPos.y + 17);
				break;
			}
			//刺客
			case HeroProfessionType_Hero_Enum.Assassinator: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xf2a9ff);
				this.professionLb.string = i18n("刺客");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_cike" : "guild/ui/kjzx_img_bghui3";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_ttcike";
				this.bg_effect.node.setPosition(this._effOriginPos.x + 18, this._effOriginPos.y + 2);
				break;
			}
			//法师
			case HeroProfessionType_Hero_Enum.Pastor: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xa9e0ff);
				this.professionLb.string = i18n("法师");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_fashi" : "guild/ui/kjzx_img_bghui4";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_ttfashi";
				this.bg_effect.node.setPosition(this._effOriginPos.x + 1, this._effOriginPos.y + 2);
				break;
			}
			//辅助
			case HeroProfessionType_Hero_Enum.Assistor: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xa9ffe4);
				this.professionLb.string = i18n("辅助");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_fuzhu" : "guild/ui/kjzx_img_bghui5";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_ttfuzhu";
				this.bg_effect.node.setPosition(this._effOriginPos.x - 5, this._effOriginPos.y - 21);
				break;
			}
			//射手
			case HeroProfessionType_Hero_Enum.Shooter: {
				this.professionLb.node.color = ColorUtils.hexToCCColor(0xc9ffa9);
				this.professionLb.string = i18n("射手");
				this.top_bg_img.source = this._curSelectGrade ? "guild/ui/kjzx_img_sheshou" : "guild/ui/kjzx_img_bghui6";
				this.pro_img.source = "guild/ui/guildSkill/kjzx_img_ttsheshou";
				this.bg_effect.node.setPosition(this._effOriginPos.x - 2, this._effOriginPos.y - 3);
				break;
			}
		}
	}

	// /**
	//  * 更新资源栏
	//  */
	// private _updateResourceBar() {
	// 	// 顶部资源条
	// 	let data = [
	// 		[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDevote, false],
	// 		[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeGold, false],
	// 	];
	// 	let resourceData: IResourseBarData = {
	// 		data: data,
	// 	};
	// 	this._resourceBar.setData(resourceData);
	// }

	/**
	 * 更新上班部分（技能item等）
	 */
	private _updateJuniorContent() {
		let curProConf = this._module.guildSkillCfg.getValue(this._curSelectProType);

		for (let i = 0, len = curProConf.getKeys().length; i < len; i++) {
			let type = curProConf.getKeys().get(i);
			let itemComp: SkillItemForXLZXComp = this[`_skillItem${type}`];

			if ((this._curSelectGrade == SkillGradeType.Junior && type > GuildModule.JuniorMaxType) || (this._curSelectGrade == SkillGradeType.Superior && type <= GuildModule.JuniorMaxType)) {
				itemComp.node.active = false;
				continue;
			}

			itemComp.node.active = true;

			let typeConf: Dictionary<number, GuildSkillLO> = curProConf.getValue(type);
			let itemData: SkillItemForXLZXCompData = {
				iconPath: ResPathUtils.getShuzhiPath(`skill/${typeConf.getValue(1).icon}`),
				maxLevel: typeConf.getKeys().length,
				curLevel: 0,
				canActive: false,
				skillCfg: null,
				nextSkillCfg: null,
			};

			let curLevel = this._module.getSkillLevel(this._curSelectProType, type);
			let curConfig = typeConf.getValue(curLevel == 0 ? 1 : curLevel);
			let nextConfig: GuildSkillLO | null = typeConf.getValue(curLevel + 1);
			// this._module.guildSkillCfg
			// .getValue(this._curSelectProType)
			// .getValue(this._curSelectSkillType)
			// .getValue(curLevel + 1);
			if (curLevel == 0) {
				let canActive = this._module.checkCondition(this._curSelectProType, type, curConfig.level);
				itemData.canActive = canActive;
			}
			itemData.curLevel = curLevel;
			itemData.skillCfg = curConfig;
			itemData.nextSkillCfg = nextConfig;
			itemComp.data = itemData;
			itemComp.select = type == this._curSelectSkillType ? true : false;
		}
	}

	/**
	 * 更新下半部分（属性数据等）
	 */
	private _updateBottomContent() {
		let selectItem = this._itemList.get(this._curSelectSkillType - 1);
		if (null == selectItem.data) {
			return;
		}
		// let curLevel = selectItem.data.curLevel;
		let curLevel = this._module.getSkillLevel(this._curSelectProType, selectItem.data.skillCfg.type);

		let curConfig: GuildSkillLO | null = this._module.guildSkillCfg.getValue(this._curSelectProType).getValue(this._curSelectSkillType).getValue(curLevel);
		let nextConfig: GuildSkillLO | null = this._module.guildSkillCfg
			.getValue(this._curSelectProType)
			.getValue(this._curSelectSkillType)
			.getValue(curLevel + 1);

		let proName = curConfig ? curConfig.name : nextConfig.name;
		this._skillNameLb.string = proName;

		let level = this._module.getSkillLevel(this._curSelectProType, this._curSelectSkillType);
		let curAttr: any[][] | null = curConfig && JSON.parse(curConfig.attrAdd);
		let nexAttr: any[][] | null = nextConfig && JSON.parse(nextConfig.attrAdd);
		let attrListData: AttrItemForXLZXCompData[] = [];
		let attrLen = curAttr?.length || nexAttr?.length || 0;
		for (let i = 0; i < attrLen; i++) {
			let curStr = "0";
			if (curAttr) {
				let attr = curAttr[i];
				curStr = level > 0 ? GeneralConfig.getAttrName(attr[0]) + " +" + GeneralConfig.getAttrValueStr(attr[0], attr[1]) : GeneralConfig.getAttrName(attr[0]) + " +0";
			} else {
				let attr = nexAttr[i];
				curStr = level > 0 ? GeneralConfig.getAttrName(attr[0]) + " +" + GeneralConfig.getAttrValueStr(attr[0], attr[1]) : GeneralConfig.getAttrName(attr[0]) + " +0";
			}

			let nextStr = "+0";
			if (nexAttr) {
				let attr = nexAttr[i];
				nextStr = GeneralConfig.getAttrName(attr[0]) + " +" + GeneralConfig.getAttrValueStr(attr[0], attr[1]);
			}

			let datatemp: AttrItemForXLZXCompData = {
				curAttrStr: curStr,
				nextAttrStr: nextStr,
				isMax: !nextConfig && level > 0,
			};
			attrListData.push(datatemp);
		}
		this._attrGp.dataProvider = attrListData;

		// 是否符合升级条件（如：前一级是否已经达到10级）
		this._conditionLb.active = false;
		let isCanActive = true;
		if ((nextConfig?.condition || nextConfig?.condition2) && selectItem?.data && this._module.getSkillLevel(this._curSelectProType, selectItem.data.skillCfg.type) === 0) {
			// let condition = JSON.parse(nextConfig.condition);
			// let lastLevel = this._module.getSkillLevel(this._curSelectProType, condition[0][0]);
			// if (lastLevel < condition[0][1]) {
			// 	this._conditionLb.active = true;
			// }

			
			isCanActive = this._module.checkCondition(this._curSelectProType, selectItem.data.skillCfg.type, nextConfig.level);

			this._conditionLb.active = !isCanActive;
			if (this._curSelectGrade == SkillGradeType.Junior) {
				let condition = JSON.parse(nextConfig.condition);
				if (condition) {
					this._conditionLb.getComponent(cc.Label).string = i18n`需要上一个技能达到${condition[0][1]}级`;
				} else {
					this._conditionLb.getComponent(cc.Label).string = i18n`数据错误`;
				}
			} else {
				if (nextConfig.condition) {
					this._conditionLb.getComponent(cc.Label).string = i18n`初级集训全部满级可解锁`;
				} else {
					this._conditionLb.getComponent(cc.Label).string = i18n`对任意职业的技能免伤技能满级后解锁`;
				}
			}
		}

		// 最大等级
		this._costGp.active = false;
		this._cannotUpgradeTipLb.active = false;
		this._cannotUpgradeTipImg.active = false;
		this._upgradeBtn.node.active = false;
		// this.red_point_node.active = false;
		if (!nextConfig && level > 0) {
			this._cannotUpgradeTipLb.active = true;
			this._cannotUpgradeTipImg.active = true;
		} else {
			if (isCanActive) {
				this._costGp.active = true;
				this._upgradeBtn.node.active = true;
				this._upgradeBtn.string = i18n`升 ${this._upLevelNum == 1 ? "" : this._upLevelNum} 级`;
				// 红点
				UIUtils.setGrey(this._upgradeBtn.node, true);
				if (curLevel === 0 && !selectItem.data.canActive) {
					UIUtils.setGrey(this._upgradeBtn.node, true);
				} else if (this._module.checkEnough(nextConfig, false)) {
					UIUtils.setGrey(this._upgradeBtn.node, false);
					// this.red_point_node.active = true;
				}
			} else {
				this._costGp.active = false;
			}
		}
	}

	// 可升等级阶段
	private _upLevelSection: number[] = [1, 5];

	/**
	 * 计算消耗
	 * @returns
	 */
	private _updateCost() {
		let selectItem = this._itemList.get(this._curSelectSkillType - 1);

		if (null == selectItem.data) {
			return;
		}

		this._upLevelNum = 0;

		this._costCfgList.clear();

		let curLevel = this._module.getSkillLevel(this._curSelectProType, selectItem.data.skillCfg.type);

		let cfgList = this._module.guildSkillCfg.getValue(this._curSelectProType).getValue(this._curSelectSkillType);

		let nextConfig: GuildSkillLO | null = cfgList.getValue(curLevel + 1);

		let costRecordTmp: Dictionary<number, Dictionary<number, Dictionary<number, number>>> = new Dictionary<number, Dictionary<number, Dictionary<number, number>>>();

		while (this._upLevelNum < GuildTrainingCenterView.UpLevelMaxNum) {
			let costs = [];
			let lastCost = costRecordTmp.getValue(this._upLevelNum);
			// 记录消耗
			nextConfig?.costs.entites.forEach((loader: IEntityDataLoader) => {
				let num = 0;
				// if (this._costCfgList.getValue(loader.type)?.getValue(loader.code)) {
				// 	num = this._costCfgList.getValue(loader.type).getValue(loader.code);
				// }

				let lastCostNum = lastCost?.getValue(loader.type)?.getValue(loader.code);
				if (lastCostNum) {
					num = lastCostNum;
				}

				costs.push([loader.type, loader.code, num + loader.num]);
			});

			if (nextConfig && (EntityDataLoader.Ins.checkEnough(costs) || this._upLevelNum == 0)) {
				this._upLevelNum++;

				let costTmp = new Dictionary<number, Dictionary<number, number>>();
				// 记录消耗
				nextConfig?.costs.entites.forEach((loader: IEntityDataLoader) => {
					// if (this._costCfgList.contains(loader.type)) {
					// 	let tmp = this._costCfgList.getValue(loader.type);
					// 	if (tmp.contains(loader.code)) {
					// 		tmp.overlay(loader.code, tmp.getValue(loader.code) + loader.num);
					// 	} else {
					// 		tmp.add(loader.code, loader.num);
					// 	}
					// } else {
					// 	this._costCfgList.add(loader.type, new Dictionary<number, number>().add(loader.code, loader.num));
					// }

					if (costTmp.contains(loader.type)) {
						let tmp = costTmp.getValue(loader.type);
						if (tmp.contains(loader.code)) {
							tmp.overlay(loader.code, tmp.getValue(loader.code) + loader.num);
						} else {
							tmp.add(loader.code, loader.num);
						}
					} else {
						costTmp.add(loader.type, new Dictionary<number, number>().add(loader.code, loader.num));
					}

					let lastCostNum = lastCost?.getValue(loader.type)?.getValue(loader.code);
					if (lastCostNum) {
						costTmp.getValue(loader.type).setValue(loader.code, costTmp.getValue(loader.type).getValue(loader.code) + lastCostNum);
					}
				});

				costRecordTmp.add(this._upLevelNum, costTmp);

				nextConfig = cfgList.getValue(curLevel + 1 + this._upLevelNum);
			} else {
				break;
			}
		}

		// 从高等级往低等级找
		for (let i = this._upLevelSection.length - 1; i >= 0; i--) {
			let level = this._upLevelSection[i];
			if (this._upLevelNum >= level) {
				this._costCfgList = costRecordTmp.getValue(level);
				this._upLevelNum = level;
				break;
			}
		}

		// 消耗
		this._costGp.removeAllChildren();
		this._costCfgList.foreach((type: number, nums: Dictionary<number, number>) => {
			nums.foreach((code: number, num: number) => {
				let itemData: ICommonIconWithNumData = {
					typeCodeNum: [type, code, num],
					showEnough: true,
					showHave: true,
					showBackground: true,
				};
				let costItem = cc.instantiate(this._commonIconWithNumH);
				costItem.getComponent(CommonIconWithNumComponent).setData(itemData);
				this._costGp.addChild(costItem);
			});
		});

		// nextConfig?.costs.entites.forEach((loader: IEntityDataLoader) => {
		// 	let itemData: ICommonIconWithNumData = {
		// 		typeCodeNum: [loader.type, loader.code, loader.num],
		// 		showEnough: true,
		// 		showHave: true,
		// 		showBackground: true,
		// 	};
		// 	let costItem = cc.instantiate(this._commonIconWithNumH);
		// 	costItem.getComponent(CommonIconWithNumComponent).setData(itemData);
		// 	this._costGp.addChild(costItem);
		// });
	}

	public updateView(args?: any) {
		super.updateView(args);

		// if (!this._module.skillList) {
		// 	GuildSkillProxy.Ins.GetGuildSkillInfoRequest([]);
		// 	return;
		// }

		// // this._updateResourceBar();
		this._updateJuniorContent();
		this._updateCost();
		this._updateBottomContent();
		this._updateProgressBar();
		this._calcResetReward();

		NoticeMgr.Ins.updateNotice(NoticeType.GuildJuniorTab, { curSelectProType: this._curSelectProType, grade: SkillGradeType.Junior });
		NoticeMgr.Ins.updateNotice(NoticeType.GuildSuperiorTab, { curSelectProType: this._curSelectProType, grade: SkillGradeType.Superior });
	}

	/**
	 * 选中 item
	 * @param skillItem
	 */
	private _chooseItem(skillItem: SkillItemForXLZXComp) {
		skillItem.select = true;
		this.curSelectSkillTypeIndex = skillItem.data.skillCfg.type;
	}

	private set curSelectSkillTypeIndex(curSelectSkillTypeIndex: number) {
		this._curSelectSkillType = curSelectSkillTypeIndex;
		this._updateCost();
		this._updateBottomContent();
	}

	/**
	 * 更新总进度
	 */
	private _updateProgressBar() {
		let maxValue = 0;
		let curValue = 0;

		let curConfig: Dictionary<number, Dictionary<number, GuildSkillLO>> = this._module.guildSkillCfg.getValue(this._curSelectProType);
		// curConfig.getValues().forEach((configs: Dictionary<number, GuildSkillLO>) => {
		// 	maxValue += configs.length;
		// 	curValue += this._module.getSkillLevel(this._curSelectProType, configs.getValue(1).type);
		// });

		for (let i = 0, len = curConfig.length; i < len; i++) {
			let configs: Dictionary<number, GuildSkillLO> = curConfig.getValueByIndex(i);
			if (configs.getValue(1).type > GuildModule.JuniorMaxType) {
				break;
			}

			maxValue += configs.length;
			curValue += this._module.getSkillLevel(this._curSelectProType, configs.getValue(1).type);
		}

		let roundProgressBarData: CircleProgressBarData = {
			maxValue: maxValue,
			curValue: curValue,
		};

		this._progressBar.data = roundProgressBarData;
	}

	private _calcResetReward() {
		let allLength = GuildSkillResetLO.store.length;

		let restNum = 1;
		if (this._module.resetNum <= 0) {
			restNum = 1;
		} else if (this._module.resetNum >= allLength) {
			restNum = allLength;
		} else {
			restNum = this._module.resetNum + 1;
		}
		let conf = GuildSkillResetLO.get(restNum);
		this._resetInfoCache.conf = conf;

		// <type, <code, num>> 计算返还的消耗
		let rewardTmp: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>();
		this._module.guildSkillCfg.getValue(this._curSelectProType).foreach((skillType: number, cfgs: Dictionary<number, GuildSkillLO>) => {
			let curSkillLevel = this._module.getSkillLevel(this._curSelectProType, skillType);
			for (let level = 1; level <= curSkillLevel; level++) {
				cfgs.getValue(level).costs.entites.forEach((loader: IEntityDataLoader) => {
					if (rewardTmp.contains(loader.type)) {
						if (rewardTmp.getValue(loader.type).contains(loader.code)) {
							let originNum = rewardTmp.getValue(loader.type).getValue(loader.code);
							rewardTmp.getValue(loader.type).setValue(loader.code, loader.num + originNum);
						} else {
							rewardTmp.getValue(loader.type).add(loader.code, loader.num);
						}
					} else {
						let codeDic = new Dictionary<number, number>();
						codeDic.add(loader.code, loader.num);
						rewardTmp.add(loader.type, codeDic);
					}
				});
			}
		});

		this._resetInfoCache.resetReward.length = 0;
		rewardTmp.foreach((type: number, nums: Dictionary<number, number>) => {
			nums.foreach((code: number, num: number) => {
				let entityData: IEntityData = {
					type: type,
					code: code,
					num: num,
				};
				this._resetInfoCache.resetReward.push(entityData);
			});
		});

		this._resetBtn.node.active = false;
		if (this._resetInfoCache.conf && this._resetInfoCache.resetReward.length > 0) {
			this._resetBtn.node.active = true;
		}
	}

	/**
	 * 更新tab红点
	 * @param params
	 * @returns
	 */
	private _updateTabRedPoint(params: any) {
		if (this._module.hasCloseGuildSkillView) {
			return false;
		}

		// 当前选中的职业
		let curSelectProType = params["curSelectProType"];
		// 当前选中的级别
		let grade = params["grade"];

		let cfgDicTmp01: Dictionary<number, Dictionary<number, GuildSkillLO>> = this._module.guildSkillCfg.getValue(curSelectProType);

		for (let i = 0, len = cfgDicTmp01.length; i < len; i++) {
			let cfgDicTmp02: Dictionary<number, GuildSkillLO> = cfgDicTmp01.getValueByIndex(i);
			let type = cfgDicTmp02.getValue(1).type;

			if (grade == SkillGradeType.Junior && type > GuildModule.JuniorMaxType) {
				continue;
			} else if (grade == SkillGradeType.Superior && type <= GuildModule.JuniorMaxType) {
				continue;
			}

			let curLevel = this._module.getSkillLevel(curSelectProType, type);

			let cfg = cfgDicTmp02.getValue(1);
			if (curLevel == 0) {
				let  isCanActive = this._module.checkCondition(curSelectProType, type, curLevel + 1);
				if (isCanActive && this._module.checkEnough(cfg)) {
					return true;
				}
			} else {
				let nextCfg = cfgDicTmp02.getValue(curLevel + 1);
				if (nextCfg && this._module.checkEnough(nextCfg)) {
					return true;
				}
			}
		}

		return false;
	}

	public onClose() {
		if (this._resetInfoCache) {
			this._resetInfoCache.conf = null;
			this._resetInfoCache.resetReward.length = 0;
		}

		this._module.hasCloseGuildSkillView = true;
		this._module.skillRpCheck();

		super.onClose();
	}
}
