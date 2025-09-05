import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { HeroModule } from "../hero/HeroModule";
import { HeroTransformChoosePanelItem, IHeroTransformChoosePanelItemData } from "./HeroTransformChoosePanelItem";
import { HeroTransformModule } from "./HeroTransformModule";


export interface IHeroTransformChoosePanelData {
	heroList: Hero_GameDef_S2C[];
	clickOkBtnFunc: (heroInfo: Hero_GameDef_S2C) => void;

	lastUuid?: string;
}

@RefClass
export class HeroTransformChoosePanel extends BasePanel {
	protected _heroList: ScrollerListComponent<IHeroTransformChoosePanelItemData>;
	protected _filterTabBar: TabBarComponent;
	protected _closeBtn: CommonButtonComponent;
	protected _tips: cc.Label;
	protected _targetHeroItem: BaseItem;
	protected _okBtn: CommonButtonComponent;
	protected item_mask: cc.Node;

	protected targetUuid: string = "";

	protected _curIndex: number;
	protected _allHero: Hero_GameDef_S2C[] = [];
	protected _param: IHeroTransformChoosePanelData;

	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformChoosePanel";
		this.isOpaque = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
		this._heroList.setItemComponent(HeroTransformChoosePanelItem);
		this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

		this._tips = this.ResBase.getComponent("tips", cc.Label);
		this._targetHeroItem = this.ResBase.getComponent("targetHeroItem", BaseItem);
		this._okBtn = this.ResBase.getComponent("okBtn", CommonButtonComponent);
		this.item_mask = this.ResBase.getNode("item_mask");

		this._targetHeroItem.touchEnable = true;
		this._targetHeroItem.actionType = EntityActionType.Detial;
		this._targetHeroItem.isShowNameLabel = true;
		this._targetHeroItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
		this._targetHeroItem.isShowNumLabel = false;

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

	protected _updateTab(index: number): void {
		this._curIndex = index;
		this._updateHeroList();
	}

	protected _updateAllHero(): void {
		if (this._param?.heroList) {
			this._allHero = this._param.heroList;
		} else {
			this._allHero = HeroModule.Ins.heroList.getArray();
		}

		this._allHero.sort((a, b) => {
			let cfgA = HeroLO.get(a.code);
			let cfgB = HeroLO.get(b.code);
			let infoA = HeroTransformModule.Ins.getHeroTransformInfo(a.uuid);
			let infoB = HeroTransformModule.Ins.getHeroTransformInfo(b.uuid);

			let levelA = infoA?.transformLevel ?? 0;
			let levelB = infoB?.transformLevel ?? 0;
			if (levelA != levelB) return levelB - levelA;

			// if (a.pos != b.pos) return a.pos && b.pos ? a.pos - b.pos : b.pos - a.pos;
			if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
			if (a.starLevel != b.starLevel) return b.starLevel - a.starLevel;
			if (a.level != b.level) return b.level - a.level;
			return a.code - b.code;
		});
	}

	public initRunData(args?: IHeroTransformChoosePanelData) {
		super.initRunData(args);
		this._param = args;

		this._updateAllHero();
		this._filterTabBar.setIndex(TabBarComponent.NONE);
	}

	protected addEvents(): void {
		super.addEvents();
		this._okBtn.addListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._okBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected _onClickOkBtn(): void {
		if (!this.targetUuid) {
			PopMgr.Ins.show(i18n("未选中队士！"));
			return;
		}

		let targetHeroInfo = HeroModule.Ins.getHero(this.targetUuid);
		this._param.clickOkBtnFunc(targetHeroInfo);
		this.close();
	}

	public updateView(arg?: IHeroTransformChoosePanelData): void {
		super.updateView(arg);

		if (arg?.lastUuid) {
			this.targetUuid = arg.lastUuid;
		}

		this._updateHeroItem();
		this._updateHeroList();
	}

	protected _updateHeroItem() {
		let targetHeroInfo = HeroModule.Ins.getHero(this.targetUuid);
		this._tips.string = i18n`达到40星可进行队员特训`;
		if (targetHeroInfo) {
			this.item_mask.active = false;
			this._targetHeroItem.node.active = true;

			let targetHeroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, targetHeroInfo.code) as HeroDataLoader;
			targetHeroLoader.showLevel = targetHeroInfo.level;
			targetHeroLoader.showAvatar = targetHeroInfo.dermaCode;
			let targetHeroName = targetHeroLoader.name;
			this._targetHeroItem.loader = targetHeroLoader;

		} else {
			this.item_mask.active = true;
			this._targetHeroItem.node.active = false;
		}
	}

	protected _updateHeroList(): void {
		let dataList: IHeroTransformChoosePanelItemData[] = [];
		let heroList = this._allHero;
		let filteredHeroList = heroList.filter((hero, index) => {
			let heroLO = HeroLO.get(hero.code);
			if (heroLO.profession) {
				return this._curIndex == TabBarComponent.NONE || this._curIndex == 0 || this._curIndex == heroLO.profession;
			}
			return false;
		});

		for (let i = 0; i < filteredHeroList.length; i++) {
			let hero = HeroModule.Ins.getHero(filteredHeroList[i].uuid)
			let config = HeroLO.get(hero.code)
			if (config.isVoidHero)
				continue
			dataList.push({
				heroInfo: hero,
				heroList: [].concat(this._allHero),
				onClick: this._onHeroSelect.bind(this),
				isSelect: filteredHeroList[i].uuid == this.targetUuid
			});
		}
		this._heroList.replaceAll([].concat(dataList));
		this._heroList.emptyTip.active = dataList.length == 0;
	}

	protected _onHeroSelect(data: IHeroTransformChoosePanelItemData): void {
		this.targetUuid = data.heroInfo.uuid;
		this._updateHeroItem();
		this._updateHeroList();
	}

	protected onClose() {
		this.targetUuid = "";
		this._allHero.length = 0;

		super.onClose();
	}
}
