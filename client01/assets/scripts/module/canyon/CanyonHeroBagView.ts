import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CanyonHeroInfo_CanyonHero_S2C } from "../../proxy/proto/CanyonHeroProto";
import { Fish_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../common/view/CommonHeroInfoDetailView";
import { HeroModule } from "../hero/HeroModule";
import { CanyonModule } from "./CanyonModule";
import { CanyonHeroBagViewItem, ICanyonHeroBagViewItemData } from "./components/CanyonHeroBagViewItem";
import { CanyonHeroBagViewVo } from "./vos/CanyonHeroBagViewVo";

@RefClass
export class CanyonHeroBagView extends BaseView {
	protected _heroList: ScrollerListComponent<ICanyonHeroBagViewItemData>;
	protected _filterTabBar: TabBarComponent;
	protected _closeBtn: CommonButtonComponent;

	protected _curIndex: number;
	private _params: CanyonHeroBagViewVo;

	public constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_bag_view";
		this.isOpaque = true;
	}

	public init(root: cc.Node): void {
		super.init(root);

		this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
		this._heroList.setItemComponent(CanyonHeroBagViewItem);
		this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

		this._initTabBar();
	}

	protected _initTabBar(): void {
		let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
		let dataList: ITabBarItemData[] = [];
		for (let i = 0; i < filterTypeList.length; i++) {
			let profession = filterTypeList[i];
			dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
		}
		this._filterTabBar.canDisselect = true;
		this._filterTabBar.onItemSelectCallback = this._updateTab.bind(this);
		this._filterTabBar.setData(dataList);
	}

	public initRunData(args: CanyonHeroBagViewVo) {
		super.initRunData(args);
		this._params = args;

		this._filterTabBar.setIndex(TabBarComponent.NONE);
	}

	protected addEvents(): void {
		super.addEvents();
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	public updateView(arg?: CanyonHeroBagViewVo): void {
		super.updateView(arg);
	}

	private _updateHeroList(): void {
		let dataList: ICanyonHeroBagViewItemData[] = [];
		let heroList = CanyonModule.Ins.heroList;
		let filteredHeroList = heroList.filter((hero, index) => {
			let heroLO = HeroLO.get(hero.hero.code);

			let profession = heroLO.profession
			if (heroLO.isVoidHero && hero.hero.boundHeroUuid) {
				let bindHero = CanyonModule.Ins.getHeroByUuid(hero.hero.boundHeroUuid)
				if (bindHero) {
					profession = HeroLO.get(bindHero.hero.code).profession
				}
			}
			if (profession) {
				return this._curIndex == TabBarComponent.NONE || this._curIndex == profession
			}
			return false;
		});

		filteredHeroList.sort((a: CanyonHeroInfo_CanyonHero_S2C, b: CanyonHeroInfo_CanyonHero_S2C) => {
			let cfgA = HeroLO.get(a.hero.code);
			let cfgB = HeroLO.get(b.hero.code);
			if (a.hero.pos != b.hero.pos) return a.hero.pos && b.hero.pos ? a.hero.pos - b.hero.pos : b.hero.pos - a.hero.pos;
			if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
			if (a.hero.starLevel != b.hero.starLevel) return b.hero.starLevel - a.hero.starLevel;
			if (a.hero.level != b.hero.level) return b.hero.level - a.hero.level;
			return a.hero.code - b.hero.code;
		});

		for (let i = 0; i < filteredHeroList.length; i++) {
			let heroData = filteredHeroList.get(i);
			dataList.push({
				heroInfo: heroData.hero,
				onClick: (data: ICanyonHeroBagViewItemData) => {
					let viewData: ICommonHeroInfoDetailViewData = {
						hero: data.heroInfo,
						equipList: heroData.equipList,
						runeList: heroData.runeList ?? new List<Rune_GameDef_S2C>(),
						heroArtifactList: heroData.heroArtifactList ?? new List<HeroArtifact_GameDef_S2C>(),
						magicalList: heroData.magicalList ?? new List<Magical_GameDef_S2C>(),
						fishList: heroData.fishList ?? new List<Fish_GameDef_S2C>(),
						fishTankLevel: heroData.hero?.fishTankLevel ?? 1,
						horseInfo: heroData?.vehicleInfo 
					};
					UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, viewData);
				},
			});
		}

		this._heroList.replaceAll([].concat(dataList));
	}

	protected _updateTab(index: number): void {
		this._curIndex = index;
		this._updateHeroList();
	}

	protected onClose() {
		super.onClose();
	}
}
