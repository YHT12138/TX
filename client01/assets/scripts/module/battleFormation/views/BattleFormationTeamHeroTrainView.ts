import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { RuneUnlockLO } from "../../../config/RuneUnlockLO";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";
import { HeroQuickTrainSubViewType } from "../../hero/HeroQuickTrainView";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroColorItem } from "../../hero/items/HeroColorItem";
import { HeroEquipSubView, IHeroEquipSubViewData } from "../../hero/subViews/HeroEquipSubView";
import { HeroUpLevelSubView, IHeroUpLevelSubVIewData } from "../../hero/subViews/HeroUpLevelSubVIew";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { HeroRuneSubView, IHeroRuneSubViewData } from "../../rune/HeroRuneSubView";
import { BattleFormationModule } from "../BattleFormationModule";
import { BattleFormationModuleEventType } from "../types/BattleFormationModuleEventType";


export interface IBattleFormationTeamHeroTrainViewData {
	/**队伍id */
	teamId: number;
	/**主队英雄uuid */
	mainUuid: string;
	/**子界面类型，默认升级 */
	subViewType?: HeroQuickTrainSubViewType;
}

@RefClass
export class BattleFormationTeamHeroTrainView extends BasePanel {
	private _heroModel: HeroDynamicModel;
	private _lastOneBtn: CommonButtonComponent;
	private _nextOneBtn: CommonButtonComponent;
	private _heroFight: cc.Label;
	private _heroQualityItem: HeroColorItem;
	private _onFormationGroup: cc.Node;
	private _tabBar: TabBarComponent;
	private _subViewContent: ViewStackComponent;
	private _heroStarBig: HeroStarComponent;
	private _title: cc.Label;
	private _heroName: cc.Label;
	private _touchChangeNode: cc.Node;

	private _curViewType: HeroQuickTrainSubViewType;
	private _param: IBattleFormationTeamHeroTrainViewData;

	private _curHero: Hero_GameDef_S2C;

	/**是否请求过最新数据 */
	private _getLastestInfoRecord: { [uuid: string]: boolean };

	public constructor() {
		super();
		this.skinName = "hero/prefabs/heroTrainPanel";
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._heroModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
		this._lastOneBtn = this.ResBase.getComponent("lastOneBtn", CommonButtonComponent);
		this._nextOneBtn = this.ResBase.getComponent("nextOneBtn", CommonButtonComponent);
		this._heroFight = this.ResBase.getComponent("heroFight", cc.Label);
		this._heroQualityItem = this.ResBase.getComponent("heroQualityItem", HeroColorItem);
		this._onFormationGroup = this.ResBase.getNode("onFormationGroup");
		this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
		this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
		this._title = this.ResBase.getComponent("title", cc.Label);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);
		this._touchChangeNode = this.ResBase.getNode("touchChangeNode");

		this._lastOneBtn.node.active = false;
		this._nextOneBtn.node.active = false;
	}

	protected addEvents(): void {
		super.addEvents();

		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._updateHeroInfo, this);
		BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._updateHeroInfo, this);
	}

	protected removeEvents(): void {
		super.removeEvents();

		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._updateHeroInfo, this);
		BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._updateHeroInfo, this);
	}

	public updateView(args: IBattleFormationTeamHeroTrainViewData) {
		super.updateView(args);
		this._param = args;
		this._getLastestInfoRecord = {};
		this._updateTabbar();
		this._updateHeroInfo();
		let defaultType = HeroQuickTrainSubViewType.UpLevel;
		this._tabBar.setIndex(args.subViewType ?? defaultType);
	}

	private _updateTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
		let listDatas: ITabBarItemData[] = [
			{ index: HeroQuickTrainSubViewType.UpLevel, text: '培养', icon: icon },
			{ index: HeroQuickTrainSubViewType.Equip, text: '装备', icon: icon },
		];
		if (this._checkRuneIsOpen()) {
			listDatas.push({ index: HeroQuickTrainSubViewType.Rune, text: '护身符', icon: icon });
		}
		this._tabBar.setData(listDatas);
	}

	private _checkRuneIsOpen(): boolean {
		let a = HangUpModule.Ins.challengeInfo.sectionId
		return a > RuneUnlockLO.get(1).condition
	}

	private _updateHeroInfo(): void {
		this._curHero = BattleFormationModule.Ins.getTeamHero(this._param.teamId, this._param.mainUuid);
		if (!this._curHero) return;

		if (!this._curHero.originalUuid && !this._getLastestInfoRecord[this._curHero.uuid]) {
			this._getLastestInfoRecord[this._curHero.uuid] = true;
			// 打开界面时请求下英雄最新数据，某些原因可能只会更新阵上的英雄数据，其他英雄只更新版本号，等前端拉取新信息
			// 后端要求阵上英雄不拉取最新数据
			if (!this._curHero.pos) {
				HeroModule.Ins.getLastestHeroInfo([this._curHero.uuid]);
			}
		}

		let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, uuid: this._param.mainUuid, originData: this._curHero }) as HeroDataLoader;
		this._heroModel.model = loader.model;
		HeroUtils.playHeroVoice(loader.code);
		this._heroFight.string = `${NumberFormatUtils.formatNumStyle1(this._curHero.fightCap)}`;
		this._onFormationGroup.active = !!this._curHero.pos;
		this._heroQualityItem.quality = loader.config.quality;
		let renderData = loader.getItemRenderData(BaseItemType.Plus);
		this._heroStarBig.data = renderData.starInfo;
		this._heroName.string = loader.name + HeroUtils.getHeroNameSuffix(this._curHero);
		this._heroName.node.color = HeroUtils.getHeroNameColor(this._curHero);
	}

	private _openSubView(index: number, data?: ITabBarItemData): void {
		this._curViewType = index;

		// 打开相应界面
		switch (this._curViewType) {
			case HeroQuickTrainSubViewType.UpLevel: {
				this._title.string = i18n('培 养');
				let viewData: IHeroUpLevelSubVIewData = {
					teamId: this._param.teamId,
					myHeroUuid: this._param.mainUuid,
				};
				this._subViewContent.open(HeroUpLevelSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.Equip: {
				this._title.string = i18n('装 备');
				let viewData: IHeroEquipSubViewData = {
					teamId: this._param.teamId,
					myHeroUuid: this._param.mainUuid,
				};
				this._subViewContent.open(HeroEquipSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.Rune: {
				this._title.string = i18n('符 文');
				let viewData: IHeroRuneSubViewData = {
					teamId: this._param.teamId,
					myHeroUuid: this._param.mainUuid,
				};
				this._subViewContent.open(HeroRuneSubView, viewData);
				break;
			}
		}
	}

	protected onClose(): void {
		super.onClose();
	}

	public destroy(): void {
		if (this._subViewContent != null) {
			this._subViewContent.dispose();
			this._subViewContent = null;
		}

		super.destroy();
	}
}