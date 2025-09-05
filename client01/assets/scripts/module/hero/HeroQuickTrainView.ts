import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroLO } from "../../config/HeroLO";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { SoulJadeUnlockLO } from "../../config/SoulJadeUnlockLO";
import { BaseItemType, PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FishTankClientInfo_FishTank_S2C } from "../../proxy/proto/FishTankProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { FishTankModule } from "../fish_tank/FishTankModule";
import { FishTankEventType } from "../fish_tank/types/FishTankEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HeroEquipModule } from "../heroEquip/HeroEquipModule";
import { HeroTransformModule } from "../heroTransform/HeroTransformModule";
import { HeroTransformSkillPanel, IHeroTransformSkillPanelData } from "../heroTransform/HeroTransformSkillPanel";
import { HeroTransformEventType } from "../heroTransform/types/HeroTransformEventType";

import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { HorseModule } from "../horse/HorseModule";
import { HorseEventType } from "../horse/comp/HorseEventType";
import { HeroRuneSubView, IHeroRuneSubViewData } from "../rune/HeroRuneSubView";
import { RuneModule } from "../rune/RuneModule";
import { RuneModuleEventType } from "../rune/types/RuneModuleEventType";
import { HeroDynamicModel } from "./HeroDynamicModel";
import { HeroModule } from "./HeroModule";
import { HeroStarComponent } from "./HeroStarComponent";
import { HeroColorItem } from "./items/HeroColorItem";
import { HeroEquipSubView, IHeroEquipSubViewData } from "./subViews/HeroEquipSubView";
import { HeroSoulJadSubView, IHeroSoulJadSubViewData } from "./subViews/HeroSoulJadSubView";
import { HeroUpLevelSubView, IHeroUpLevelSubVIewData } from "./subViews/HeroUpLevelSubVIew";
import { HeroUpPotentialitySubView } from "./subViews/HeroUpPotentialitySubView";
import { HeroUpStarSubView, IHeroUpStarSubViewData } from "./subViews/HeroUpStarSubView";
import { EHeroEventType } from "./types/EHeroEventType";
import { HeroUtils } from "./utils/HeroUtils";

export interface IHeroQuickTrainViewData {
	/**英雄信息 */
	hero: Hero_GameDef_S2C;
	/**英雄列表 */
	heroList?: Hero_GameDef_S2C[];
	/**子界面类型，默认升级 */
	subViewType?: HeroQuickTrainSubViewType;
}

export enum HeroQuickTrainSubViewType {
	/**升级 */
	UpLevel,
	/**装备 */
	Equip,
	/**升星 */
	UpStar,
	/**护身符 */
	Rune,
	/**魂玉 */
	SoulJade,
}

@RefClass
export class HeroQuickTrainView extends BasePanel {
	private _heroModel: HeroDynamicModel;
	private _lastOneBtn: CommonButtonComponent;
	private _nextOneBtn: CommonButtonComponent;
	private _closeBtn: CommonButtonComponent;
	private _heroFight: cc.Label;
	private _heroQualityItem: HeroColorItem;
	private _onFormationGroup: cc.Node;
	private _tabBar: TabBarComponent;
	private _subViewContent: ViewStackComponent;
	private _heroStarBig: HeroStarComponent;
	private _title: cc.Label;
	private _heroName: cc.Label;
	private _starLabel: cc.Label;
	private _touchChangeNode: cc.Node;
	private _skillBtnRed: cc.Node;


	private _curViewType: HeroQuickTrainSubViewType;
	private _param: IHeroQuickTrainViewData;

	private _curSortHeroList: Hero_GameDef_S2C[];
	private _curHero: Hero_GameDef_S2C;
	private _curHeroIndex: number;

	private _skillBtn: GameButton;

	/**是否请求过最新数据 */
	private _getLastestInfoRecord: { [uuid: string]: boolean };

	private _touchStartX: number;
	private _responeTouch = false;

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
		this._heroModel.isSpecial = true;
		this._lastOneBtn = this.ResBase.getComponent("lastOneBtn", CommonButtonComponent);
		this._nextOneBtn = this.ResBase.getComponent("nextOneBtn", CommonButtonComponent);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._heroFight = this.ResBase.getComponent("heroFight", cc.Label);
		this._heroQualityItem = this.ResBase.getComponent("heroQualityItem", HeroColorItem);
		this._onFormationGroup = this.ResBase.getNode("onFormationGroup");
		this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
		this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
		this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
		this._title = this.ResBase.getComponent("title", cc.Label);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);
		this._starLabel= this.ResBase.getComponent("starLabel", cc.Label);
		this._touchChangeNode = this.ResBase.getNode("touchChangeNode");
		this._skillBtn = this.ResBase.getComponent("skillBtn", GameButton);
		this._skillBtnRed = this.ResBase.getNode("skillBtnRed");
	}

	private _initTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
		let listDatas: ITabBarItemData[] = [
			{ index: HeroQuickTrainSubViewType.Equip, text: '装备', icon: icon },
			{ index: HeroQuickTrainSubViewType.UpLevel, text: '培养', icon: icon },
		];
		let heroConfig = HeroLO.get(this._curHero.code)


		let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
		let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero?.code) && isOpen;
		let cfg = HeroLO.get(this._curHero.code);
		let isColor = cfg?.color == 6;
		if (cfg && cfg.isVoidHero) {
			if (this._curHero.boundHeroUuid) {
				let curHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid);
				isColor = HeroLO.get(curHero.code).color == 6;
			}
		}
		if (!heroConfig?.isVoidHero || (isColor && isMaxStar)) {
			listDatas.push({ index: HeroQuickTrainSubViewType.UpStar, text: isMaxStar ? '潜能' : '升星', icon: icon });
		}

		if (this.checkRuneIsOpen()) {
			listDatas.push({ index: HeroQuickTrainSubViewType.Rune, text: '符文', icon: icon });
		}
		// 魂玉
		if (this.checkSoulJadeIsOpen()) {
			listDatas.push({ index: HeroQuickTrainSubViewType.SoulJade, text: '魂玉', icon: icon });
		}

		let find = false
		listDatas.forEach(e => {
			if (this._curViewType == e.index)
				find = true
		})
		if (!find) {
			this._curViewType = HeroQuickTrainSubViewType.UpLevel
			this._tabBar.currentIndex = HeroQuickTrainSubViewType.UpLevel
		}
		if (this._tabBar.currentIndex >= listDatas.length) {
			this._tabBar.currentIndex = HeroQuickTrainSubViewType.UpLevel
			this._curViewType = HeroQuickTrainSubViewType.UpLevel
		}

		this._tabBar.setData(listDatas);

		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			this._tabBar.node.active = false
		}
	}

	checkRuneIsOpen() {
		let a = HangUpModule.Ins.challengeInfo.sectionId
		return a > RuneUnlockLO.get(1).condition
	}

	checkSoulJadeIsOpen() {
		//屏蔽角色界面魂玉
		//let a = HangUpModule.Ins.challengeInfo.sectionId
		//return a > SoulJadeUnlockLO.get(1).condition
		return false
	}

	protected addEvents(): void {
		super.addEvents()
		this._lastOneBtn.addListener(BtnEventType.OnTouchTap, this._onClickLast, this);
		this._nextOneBtn.addListener(BtnEventType.OnTouchTap, this._onClickNext, this);
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
		this._skillBtn.addListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);

		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);

		HeroModule.Ins.addListener(EHeroEventType.BindVoidHeroRResponse, this._initTabbar, this);
		HeroModule.Ins.addListener(EHeroEventType.UnbindVoidHeroRResponse, this._initTabbar, this);


		BagModule.Ins.addListener(BagModuleEventType.Update, this._updateRed, this);
		RuneModule.Ins.addListener(RuneModuleEventType.RuneListUpdate, this._updateRed, this)
		RuneModule.Ins.addListener(RuneModuleEventType.RunePutAndDown, this._updateRed, this)
		RuneModule.Ins.addListener(RuneModuleEventType.RunePutDownEvent, this._updateRed, this)
		RuneModule.Ins.addListener(RuneModuleEventType.RuneCombineSkipUpdate, this._updateRed, this)
		HeroTransformModule.Ins.addListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRed, this)
		HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._updateRed, this);
		FishTankModule.Ins.addListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);

		this._touchChangeNode.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
		this._touchChangeNode.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._lastOneBtn.removeListener(BtnEventType.OnTouchTap, this._onClickLast, this);
		this._nextOneBtn.removeListener(BtnEventType.OnTouchTap, this._onClickNext, this);
		this._skillBtn.removeListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);

		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);

		HeroModule.Ins.removeListener(EHeroEventType.BindVoidHeroRResponse, this._initTabbar, this);
		HeroModule.Ins.removeListener(EHeroEventType.UnbindVoidHeroRResponse, this._initTabbar, this);

		BagModule.Ins.removeListener(BagModuleEventType.Update, this._updateRed, this);
		RuneModule.Ins.removeListener(RuneModuleEventType.RuneListUpdate, this._updateRed, this)
		RuneModule.Ins.removeListener(RuneModuleEventType.RunePutAndDown, this._updateRed, this)
		RuneModule.Ins.removeListener(RuneModuleEventType.RunePutDownEvent, this._updateRed, this)
		RuneModule.Ins.removeListener(RuneModuleEventType.RuneCombineSkipUpdate, this._updateRed, this)
		HeroTransformModule.Ins.removeListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRed, this);
		HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._updateRed, this);
		FishTankModule.Ins.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);

		this._touchChangeNode.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
		this._touchChangeNode.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
	}

	public updateView(args: IHeroQuickTrainViewData) {
		super.updateView(args);
		this._param = args;
		this._getLastestInfoRecord = {};
		this._curHero = args.hero;
		this.log('当前英雄信息', this._curHero);
		this._initTabbar()
		this._updateSortHeroList();
		this._updateCurHeroIndex();
		this._updateHeroInfo();
		let defaultType = HeroModule.Ins.isHeroCanUpStar(this._curHero) ? HeroQuickTrainSubViewType.UpStar : HeroQuickTrainSubViewType.Equip;
		this._tabBar.setIndex(args.subViewType ?? defaultType);
	}

	private _updateSortHeroList(): void {
		if (this._param.heroList) {
			this._curSortHeroList = this._param.heroList;
		} else {
			this._curSortHeroList = HeroModule.Ins.heroList.getArray();
			// 默认只需要保证在阵上的英雄和主界面显示的一直即可，其余随意，目前策划没有要求
			this._curSortHeroList.sort((a, b) => {
				if (a.pos != b.pos) return a.pos && b.pos ? (a.pos - b.pos) : (b.pos - a.pos);
				let cfgA = HeroLO.get(a.code);
				let cfgB = HeroLO.get(b.code);
				if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
				if (a.starLevel != b.starLevel) return b.starLevel - a.starLevel;
				if (a.level != b.level) return b.level - a.level;
				return a.code - b.code;
			});
		}
	}

	private _updateCurHeroIndex(): void {
		this._curHeroIndex = -1;
		for (let i = 0; i < this._curSortHeroList.length; i++) {
			if (this._curSortHeroList[i].uuid == this._curHero.uuid) {
				this._curHeroIndex = i;
				break;
			}
		}
		this._updateArrowBtnState();
	}

	private _updateArrowBtnState(): void {
		this._lastOneBtn.node.active = this._curHeroIndex != -1 && this._curHeroIndex > 0;
		this._nextOneBtn.node.active = this._curHeroIndex != -1 && this._curHeroIndex < this._curSortHeroList.length - 1;
	}

	private _updateHeroInfo(): void {
		if (!this._curHero) return;

		if (!this._getLastestInfoRecord[this._curHero.uuid]) {
			this._getLastestInfoRecord[this._curHero.uuid] = true;
			// 打开界面时请求下英雄最新数据，某些原因可能只会更新阵上的英雄数据，其他英雄只更新版本号，等前端拉取新信息
			// 后端要求阵上英雄不拉取最新数据
			if (!this._curHero.pos) {
				HeroModule.Ins.getLastestHeroInfo([this._curHero.uuid]);
			}
		}

		let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, uuid: this._curHero.uuid }) as HeroDataLoader;
		this._heroModel.model = loader.model;
		HeroUtils.playHeroVoice(loader.code);
		this._heroFight.string = `${NumberFormatUtils.formatNumStyle1(this._curHero.fightCap)}`;
		this._onFormationGroup.active = !!this._curHero.pos;
		this._heroQualityItem.quality = loader.config.quality;
		let renderData = loader.getItemRenderData(BaseItemType.Plus);
		this._heroStarBig.data = renderData.starInfo;
		let starNum = renderData.starInfo.starLevel;
		this._starLabel.string = "("+starNum+"星)";
		this._heroName.string = loader.name + HeroUtils.getHeroNameSuffix(this._curHero);
		this._heroName.node.color = HeroUtils.getHeroNameColor(this._curHero);
		let isPoten = this._curViewType == HeroQuickTrainSubViewType.UpStar && this._title.string == '潜 能';
		this._skillBtn.node.active = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroTransform, false).allow && HeroTransformModule.Ins.checkCanTransform(this._curHero.uuid) && !isPoten;
		if (this._curViewType == HeroQuickTrainSubViewType.Rune) {
			this._skillBtn.node.active = false
			this._onFormationGroup.active = false
		}
		this._updateRed();

	}

	private _updateRed(): void {
		let transformTalentRed = HeroTransformModule.Ins.isHeroCanChooseTalent(this._curHero.uuid);
		this._skillBtnRed.active = transformTalentRed;

		let getNodeByType = (type: number) => {
			let listDatas = this._tabBar.data
			for (let i = 0; i < listDatas.length; i++) {
				if (listDatas[i].index == type) {
					return this._tabBar.node.children[i]
				}
			}

		}

		let upLevelRed = HeroModule.Ins.isHeroCanUpLevelOrUpSection(this._curHero)
			|| HeroDermaModule.Ins.isHeroCanActiveSkin(this._curHero.code)
			|| HeroDermaModule.Ins.isHeroHaveSkinCanUoLevel(this._curHero.code)
			|| transformTalentRed;
		this._updateNodeRed(getNodeByType(HeroQuickTrainSubViewType.UpLevel), upLevelRed);

		let equipRed = HeroEquipModule.Ins.isHeroHaveEquipRed(this._curHero.uuid);
		this._updateNodeRed(getNodeByType(HeroQuickTrainSubViewType.Equip), equipRed);

		let upStarRed = HeroModule.Ins.isHeroCanUpStar(this._curHero);
		let canAwake = HeroModule.Ins.isHeroCanAwake(this._curHero);

		let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
		let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero?.code) && isOpen;
		let cfg = HeroLO.get(this._curHero.code);
		let canPotentiality = false;
		if (isMaxStar && cfg?.color == 6) {
			if (!cfg?.isVoidHero) {
				canPotentiality = HeroModule.Ins.getPotentialityRed(this._curHero);
			}
		}

		if (this.isHeroInAwake()) {
			upStarRed = false
		}
		this._updateNodeRed(getNodeByType(HeroQuickTrainSubViewType.UpStar), (upStarRed || canAwake || canPotentiality));

		if (this.checkRuneIsOpen()) {
			let haveRuneCanUp = RuneModule.Ins.checkOneHeroHaveRuneCanUp(this._curHero.uuid)
			let runeCombineRed = RuneModule.Ins.checkRuneCombineRed();
			this._updateNodeRed(getNodeByType(HeroQuickTrainSubViewType.Rune), haveRuneCanUp || runeCombineRed);
		}
	}

	/**
	 * 置物坊信息更新回调
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onFishTankClientInfoUpdateHandler(target: FishTankModule, args: [FishTankClientInfo_FishTank_S2C]) {
		let info = args[0];
		if (info.heroUuid != this._curHero.uuid) {
			return;
		}

		this._updateRed();
	}

	// 英雄是否处于觉醒等级
	isHeroInAwake() {
		let store = HeroAwakeLO.store
		let find = false
		let config = HeroLO.get(this._curHero.code)
		for (let i = 0; i < store.length; i++) {
			let info = store[i]
			if (info.subType == config.subType) {
				find = true
				break
			}
		}
		if (!find) {
			return false
		}

		let starLevel = this._curHero.starLevel;
		let skillUnlock: [number] = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);
		let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : -1



		for (let i = 0; i < skillUnlock.length; i++) {
			if (starLevel >= skillUnlock[i] && (i + 1) > awakeLevel) {
				return true
			}
		}

		// return skillUnlock.includes(this._curHero.starLevel)
	}



	private _updateNodeRed(node: cc.Node, red: boolean): void {
		if (!node) return;

		node.getChildByName('noticeNode').active = red;
	}

	private _openSubView(index: number, data?: ITabBarItemData): void {
		this._curViewType = index;

		if (this._curViewType == HeroQuickTrainSubViewType.Rune) {
			this._lastOneBtn.node.active = false
			this._nextOneBtn.node.active = false
			this._skillBtn.node.active = false
			this._onFormationGroup.active = false
		}
		else {
			this._updateArrowBtnState()
			let isPoten = this._curViewType == HeroQuickTrainSubViewType.UpStar && this._title.string == '潜 能';
			this._skillBtn.node.active = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroTransform, false).allow && HeroTransformModule.Ins.checkCanTransform(this._curHero.uuid) && !isPoten;
			this._onFormationGroup.active = !!this._curHero.pos;
		}

		// 打开相应界面
		switch (this._curViewType) {
			case HeroQuickTrainSubViewType.UpLevel: {
				this._title.string = i18n('培 养');
				let viewData: IHeroUpLevelSubVIewData = {
					myHeroUuid: this._curHero.uuid,
				};
				this._subViewContent.open(HeroUpLevelSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.Equip: {
				this._title.string = i18n('装 备');
				let viewData: IHeroEquipSubViewData = {
					myHeroUuid: this._curHero.uuid,
				};
				this._subViewContent.open(HeroEquipSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.UpStar: {
				let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
				let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero?.code) && isOpen;
				let cfg = HeroLO.get(this._curHero.code);
				let isColor = cfg?.color == 6;
				let curHero = this._curHero;
				let isNoHero: boolean = false;
				if (cfg && cfg.isVoidHero) {
					curHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid);
					isColor = HeroLO.get(this._curHero.code).color == 6;
					isNoHero = true;
				}
				if (isMaxStar && isColor) {
					let pData = {
						hero: curHero,
						noSelf: false,
						isNoHero: isNoHero,
					};
					this._skillBtn.node.active = false
					this._title.string = i18n('潜 能');
					this._subViewContent.open(HeroUpPotentialitySubView, pData);
				} else {
					let viewData: IHeroUpStarSubViewData = {
						myHeroUuid: this._curHero.uuid,
					};
					this._title.string = i18n('升 星');
					this._subViewContent.open(HeroUpStarSubView, viewData);
				}
				break;
			}
			case HeroQuickTrainSubViewType.Rune: {
				this._title.string = i18n('符 文');
				let viewData: IHeroRuneSubViewData = {
					myHeroUuid: this._curHero.uuid,
				};
				this._subViewContent.open(HeroRuneSubView, viewData);
				break;
			}
			case HeroQuickTrainSubViewType.SoulJade: {
				this._skillBtn.node.active = false;
				this._title.string = i18n('魂 玉');
				let viewData: IHeroSoulJadSubViewData = {
					heroUuid: this._curHero.uuid,
				};
				this._subViewContent.open(HeroSoulJadSubView, viewData);
				break;
			}
		}
	}

	private _onHeroInfoUpdate(): void {
		let newHeroInfo = HeroModule.Ins.getHero(this._curHero.uuid);
		if (newHeroInfo) {
			this._curHero = newHeroInfo;
			this._updateHeroInfo();

			let isOpen: boolean = this._curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
			let isMaxStar = HeroUtils.isHeroMaxStar(this._curHero.code) && isOpen;
			if (this._curViewType == HeroQuickTrainSubViewType.UpStar && isMaxStar && this._title.string == '升 星') {
				this._openSubView(this._curViewType);
				this._initTabbar();
			}
		}
	}

	private _onClickLast(): void {
		if (this._curHeroIndex < 1) return;
		this._curHeroIndex--;
		this._curHero = HeroModule.Ins.getHero(this._curSortHeroList[this._curHeroIndex].uuid);
		this.log('当前英雄信息', this._curHero);

		this._initTabbar()

		this._updateHeroInfo();
		this._updateArrowBtnState();
		this._openSubView(this._curViewType);
	}

	private _onClickNext(): void {
		if (this._curHeroIndex > this._curSortHeroList.length - 2) return;
		this._curHeroIndex++;
		this._curHero = HeroModule.Ins.getHero(this._curSortHeroList[this._curHeroIndex].uuid);
		this.log('当前英雄信息', this._curHero);

		this._initTabbar()

		this._updateHeroInfo();
		this._updateArrowBtnState();
		this._openSubView(this._curViewType);
	}

	private _onTouchStart(event: cc.Event.EventTouch): void {
		this._touchStartX = event.getLocation().x;
		this._responeTouch = true;
	}

	private _onTouchMove(event: cc.Event.EventTouch): void {
		if (!this._responeTouch) return;
		let step = 20;
		let curPosX = event.getLocation().x;
		if (Math.abs(curPosX - this._touchStartX) > step) {
			this._responeTouch = false;
			if (curPosX > this._touchStartX) {
				this._onClickLast();
			} else {
				this._onClickNext();
			}
		}
	}

	private _onClickSkillBtn() {
		let data: IHeroTransformSkillPanelData = {
			heroUuid: this._curHero.uuid
		};
		UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
		return;
	}

	protected onClose(): void {
		super.onClose();
		this._responeTouch = false;
	}

	public destroy(): void {
		if (this._subViewContent != null) {
			this._subViewContent.dispose();
			this._subViewContent = null;
		}

		super.destroy();
	}

}