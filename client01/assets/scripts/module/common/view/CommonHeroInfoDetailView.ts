import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroColorItem } from "../../hero/items/HeroColorItem";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroQuickTrainSubViewType } from "../../hero/HeroQuickTrainView";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, Halo_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C, SoulJade_GameDef_S2C, VehicleInfo_GameDef_S2C, Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { List } from "../../../extension/basecore/List";
import { HeroModule } from "../../hero/HeroModule";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { HeroUpLevelSubView, IHeroUpLevelSubVIewData } from "../../hero/subViews/HeroUpLevelSubVIew";
import { HeroEquipSubView, IHeroEquipSubViewData } from "../../hero/subViews/HeroEquipSubView";
import { HeroRuneSubView, IHeroRuneSubViewData } from "../../rune/HeroRuneSubView";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { GetPublicPlayerDetailInfoR_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroDataLoader } from "../entites/loader/HeroDataLoader";
import { BaseItemType, PerformType } from "../../../core/constant/ClientEnum";
import { GameButton } from "../../../extension/game/GameButton";
import { HeroTransformUtil } from "../../heroTransform/utils/HeroTransformUtil";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { HeroTransformSkillPanel, IHeroTransformSkillPanelData } from "../../heroTransform/HeroTransformSkillPanel";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { HeroUpPotentialitySubView } from "../../hero/subViews/HeroUpPotentialitySubView";
import { HeroLO } from "../../../config/HeroLO";
import { ConstLO } from "../../../config/ConstLO";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroSoulJadSubView, IHeroSoulJadSubViewData } from "../../hero/subViews/HeroSoulJadSubView";
import { SDKMgr } from "../../../core/utils/SDKMgr";

export interface ICommonHeroInfoDetailViewData {
	playerId?: number;
	moduleId?: number;
	pos?: number;

	// 风物志
	heroArtifactList: List<HeroArtifact_GameDef_S2C>;

	// 装备
	equipList: List<Equip_GameDef_S2C>;

	// 护身符
	runeList: List<Rune_GameDef_S2C>;

	// 武器
	magicalList?: List<Magical_GameDef_S2C>;

	// 魂玉
	soulJadeList?: List<SoulJade_GameDef_S2C>;

	/**要展示英雄的鱼数据 */
	fishList?: List<Fish_GameDef_S2C>;
	/**要展示英雄的置物坊等级 */
	fishTankLevel?: number;

	// 英雄
	// heroList?: List<Hero_GameDef_S2C>;
	hero?: Hero_GameDef_S2C;

	/**强制隐藏武器培养界面按钮 */
	forceHideMagicBtn?: boolean

	//宠物
	horseInfo?: VehicleInfo_GameDef_S2C
	
	//光环
	haloInfo?: List<Halo_GameDef_S2C>
}

@RefClass
export class CommonHeroInfoDetailView extends BasePanel {
	private _subViewContent: ViewStackComponent;
	private _tabBar: TabBarComponent;
	private _heroModel: HeroDynamicModel;
	private _heroFight: cc.Label;
	private _onFormationGroup: cc.Node;
	private _heroQualityItem: HeroColorItem;
	private _heroStarBig: HeroStarComponent;
	private _heroName: cc.Label;
	private _title: cc.Label;
	private _skillBtn: GameButton;


	// 当前打开的界面类型
	private _curViewType: HeroQuickTrainSubViewType = HeroQuickTrainSubViewType.UpLevel;
	// 当前选中的英雄的索引
	private _curHeroIndex: number;
	// 当前选中的英雄
	private _curHero: Hero_GameDef_S2C;
	// 参数
	private _param: ICommonHeroInfoDetailViewData;

	public constructor() {
		super();
		this.skinName = "hero/prefabs/commonHeroInfoDetailView";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._heroModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
		this._heroFight = this.ResBase.getComponent("heroFight", cc.Label);
		this._heroQualityItem = this.ResBase.getComponent("heroQualityItem", HeroColorItem);
		this._onFormationGroup = this.ResBase.getNode("onFormationGroup");
		this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._title = this.ResBase.getComponent("title", cc.Label);
		this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);
		this._skillBtn = this.ResBase.getComponent("skillBtn", GameButton);


	}

	private _initTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath("tab/common_yq_0");
		let listDatas: ITabBarItemData[] = [
			{ index: HeroQuickTrainSubViewType.UpLevel, text: "培养", icon: icon },

			// { index: HeroQuickTrainSubViewType.UpStar, text: "升星", icon: icon },
			// { index: HeroQuickTrainSubViewType.Skin, text: '皮肤', icon: icon },

		];

		if (this._param.equipList || this._param.heroArtifactList || this._param.fishList)
			listDatas.push({ index: HeroQuickTrainSubViewType.Equip, text: "装备", icon: icon })

		let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
		let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero?.code) && isOpen;
		let cfg = HeroLO.get(this._curHero?.code);
		let isColor = cfg?.color == 6;
		if (cfg && cfg.isVoidHero) {
			if (this._curHero.boundHeroUuid) {
				let curHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid);
				isColor = HeroLO.get(curHero.code).color == 6;
			}
		}
		if (isMaxStar && isColor) {
			listDatas.push({ index: HeroQuickTrainSubViewType.UpStar, text: '潜能', icon: icon });
		}

		if (this._param.runeList)
			listDatas.push({ index: HeroQuickTrainSubViewType.Rune, text: "护身符", icon: icon })

		//listDatas.push({ index: HeroQuickTrainSubViewType.SoulJade, text: '魂玉', icon: icon });

		this._tabBar.setData(listDatas);
	}

	public initRunData(args: ICommonHeroInfoDetailViewData) {
		super.initRunData(args);
		this._param = args
		this._curHero = args.hero;
		this._initTabbar();
		if (this._curHero)
			this._tabBar.setIndex(this._curViewType, true);

	}

	protected addEvents(): void {
		super.addEvents();
		this._skillBtn.addListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);
		HeroModule.Ins.addListener(EHeroEventType.BindVoidHeroRResponse, this._initTabbar, this);
		HeroModule.Ins.addListener(EHeroEventType.UnbindVoidHeroRResponse, this._initTabbar, this);
		PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerDetailInfoR, this._onGetPublicPlayerDetailInfoR, this)
		//必须先添加监听再发请求
		if (this._param.playerId) {
			this._param.moduleId = this._param.moduleId || 0
			PlayerModule.Ins.getPublicPlayerDetailData(this._param.playerId, this._param.moduleId || 0, 60, this._param.playerId, this._param.moduleId || 0)
		}
	}

	protected removeEvents(): void {
		super.removeEvents();
		HeroModule.Ins.removeListener(EHeroEventType.BindVoidHeroRResponse, this._initTabbar, this);
		HeroModule.Ins.removeListener(EHeroEventType.UnbindVoidHeroRResponse, this._initTabbar, this);
		this._skillBtn.removeListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerDetailInfoR, this._onGetPublicPlayerDetailInfoR, this)
	}

	private _openSubView(index: number, data?: ITabBarItemData): void {
		this._curViewType = index;

		if (this._curViewType == HeroQuickTrainSubViewType.Rune) {
			this._onFormationGroup.opacity = 0;
			this._skillBtn.node.opacity = 0;
			this._skillBtn.enabled = false;
		} else {
			this._onFormationGroup.opacity = 255;
			this._skillBtn.node.opacity = 255;
			this._skillBtn.enabled = true;
		}

		// 打开相应界面
		switch (this._curViewType) {
			case HeroQuickTrainSubViewType.UpLevel: {
				this._title.string = i18n("培 养");
				let viewData: IHeroUpLevelSubVIewData = {
					hero: this._curHero,
				};
				this._subViewContent.open(HeroUpLevelSubView, viewData);
				break;
			}

			case HeroQuickTrainSubViewType.Equip: {
				this._title.string = i18n("装 备");
				let viewData: IHeroEquipSubViewData = {
					hero: this._curHero,
					equipList: this._param.equipList,
					heroArtifact: this._param.heroArtifactList,
					heroMagical: this._param.magicalList,
					fishList: this._param.fishList,
					fishTankLevel: this._param.fishTankLevel,
					forceHideMagicBtn: this._param.forceHideMagicBtn,
					horseList: this._param?.horseInfo?.vehicleList ?? new List(),
					horseLevel: this._param?.horseInfo?.level,
					haloList: this._param?.haloInfo ?? new List(),
					haloLevel: this._param?.haloInfo?.get(0)?.level,
				};
				this._subViewContent.open(HeroEquipSubView, viewData);
				break;
			}
			// case HeroQuickTrainSubViewType.UpStar: {
			// 	this._title.string = "升 星";
			// 	// this._subViewContent.open(HeroUpStarSubView, { hero: this._curHero });
			// 	break;
			// }
			// case HeroQuickTrainSubViewType.Skin: {
			// 	this._title.string = '皮 肤';
			// 	this._subViewContent.open(HeroSkinSubView, { hero: this._curHero });
			// 	break;
			// }
			case HeroQuickTrainSubViewType.UpStar: {
				let viewData = {
					hero: this._curHero,
					noSelf: true,
				};
				let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
				let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero?.code) && isOpen;
				let cfg = HeroLO.get(this._curHero?.code);
				let isColor = cfg?.color == 6;
				let curHero = this._curHero;
				if (cfg && cfg.isVoidHero) {
					curHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid);
					isColor = HeroLO.get(this._curHero.code).color == 6;
				}
				if (isMaxStar && isColor) {
					this._skillBtn.node.opacity = 0;
					this._title.string = i18n('潜 能');
					this._subViewContent.open(HeroUpPotentialitySubView, viewData);
				}
				break;
			}
			case HeroQuickTrainSubViewType.Rune: {
				this._title.string = i18n("护身符");
				let viewData: IHeroRuneSubViewData = {
					hero: this._curHero,
					runeList: this._param.runeList,
				};
				this._subViewContent.open(HeroRuneSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.SoulJade: {
				this._title.string = i18n('魂 玉');
				let viewData: IHeroSoulJadSubViewData = {
					heroUuid: this._curHero.uuid,
				};
				this._subViewContent.open(HeroSoulJadSubView, viewData);
				break;
			}
		}
	}

	private _onGetPublicPlayerDetailInfoR(source: PlayerModule, args: any[]) {
		let info = args[0] as GetPublicPlayerDetailInfoR_PlayerInfo_S2C
		let playerId = args[1]
		let moduleId = args[2] || 0

		if (playerId && playerId == this._param.playerId && moduleId == this._param.moduleId) {
			let detailInfo = info.detailInfo
			let heroList = detailInfo?.heroList
			heroList?.forEach(e => {
				if (e.pos == this._param.pos) {
					this._param.hero = e
				}
			})
			if (!this._param.hero) {
				PopMgr.Ins.show(i18n`找不到对应阵位的队士`)
				TimeMgr.Ins.callFew(() => this.close())
				return
			}
			this._curHero = this._param.hero
			let heroUuid = this._param.hero.uuid
			// 找到英雄装备
			let equipList: List<Equip_GameDef_S2C> = new List<Equip_GameDef_S2C>();
			detailInfo.equipList?.forEach((equipTmp: Equip_GameDef_S2C) => {
				if (equipTmp.heroUuid == heroUuid) {
					equipList.add(equipTmp);
				}
			});
			this._param.equipList = equipList

			// 找到符石
			let runeList: List<Rune_GameDef_S2C> = new List<Rune_GameDef_S2C>();
			detailInfo.runeList?.forEach((runeTmp: Rune_GameDef_S2C) => {
				if (runeTmp.heroUuid == heroUuid) {
					runeList.add(runeTmp);
				}
			});
			this._param.runeList = runeList

			// 找到风物志
			let heroArtifactList: List<HeroArtifact_GameDef_S2C> = new List<HeroArtifact_GameDef_S2C>();
			detailInfo.heroArtifactList?.forEach((heroArtifactTmp: HeroArtifact_GameDef_S2C) => {
				if (heroArtifactTmp.heroUuid == heroUuid) {
					heroArtifactList.add(heroArtifactTmp);
				}
			});
			this._param.heroArtifactList = heroArtifactList

			//宠物

			this._param.horseInfo = detailInfo?.vehicleInfo;

			// 找到武器
			let heroMagicalList = new List<Magical_GameDef_S2C>();
			detailInfo.magicalList?.forEach((heroMagicalTmp) => {
				if (heroMagicalTmp.heroUuid == heroUuid) {
					heroMagicalList.add(heroMagicalTmp);
				}
			});
			this._param.magicalList = heroMagicalList;

			// 找到置物坊数据
			// 英雄结构体里面加了置物坊等级字段，但后端只在某些模块才填充该数据，真是蛋疼
			let heroFishList: List<Fish_GameDef_S2C>;
			let fishTankLevel = 1;
			for (let i = 0; i < detailInfo.fishTanks?.length; ++i) {
				let tankInfo = detailInfo.fishTanks.get(i);
				if (tankInfo.heroUuid == heroUuid) {
					heroFishList = tankInfo.fishList;
					fishTankLevel = tankInfo.level;
					break;
				}
			}
			this._param.fishList = heroFishList ?? new List<Fish_GameDef_S2C>();
			this._param.fishTankLevel = fishTankLevel;

			this._initTabbar();
			this._tabBar.setIndex(this._curViewType, true);
			this._updateHeroInfo()
		}

	}

	public updateView(args: ICommonHeroInfoDetailViewData): void {
		super.updateView(args);
		this._param = args;
		if (args.hero) {
			this._curHero = args.hero;
			this._updateHeroInfo();
		}
	}

	private _updateHeroInfo(): void {
		if (!this._curHero) return;

		let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, originData: this._curHero }) as HeroDataLoader;
		this._heroModel.model = loader.model;
		HeroUtils.playHeroVoice(loader.code);
		let heroCfg = loader.config;
		this._heroFight.string = `${NumberFormatUtils.formatNumStyle1(this._curHero.fightCap)}`;
		this._onFormationGroup.active = !!this._curHero.pos;
		this._heroQualityItem.quality = heroCfg.quality;
		let renderData = loader.getItemRenderData(BaseItemType.Plus);
		this._heroStarBig.data = renderData.starInfo;
		this._heroName.string = HeroModule.Ins.getHeroNameFromLo(heroCfg) + HeroUtils.getHeroNameSuffix(this._curHero);
		this._heroName.node.color = HeroUtils.getHeroNameColor(this._curHero);

		let transformSection = HeroTransformUtil.getTransformSectionByLevel(this._curHero.transformLevel);
		let isPoten = this._curViewType == HeroQuickTrainSubViewType.UpStar && this._title.string == '潜 能';
		this._skillBtn.node.active = transformSection > 0 && !!HeroTransformUtil.getHeroTransformCurCfg(this._curHero.code, 1) && !isPoten;

		// this._professIcon.source = PROFESSION_CONFIG[heroCfg.profession].icon;


	}

	private _onClickSkillBtn(): void {
		if (!this._curHero) return;
		let data: IHeroTransformSkillPanelData = {
			heroInfo: this._curHero
		};
		UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
	}

	protected onClose() {
		super.onClose();
		this._curViewType = HeroQuickTrainSubViewType.UpLevel;
	}
}
