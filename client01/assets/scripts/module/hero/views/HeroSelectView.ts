/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 无损换将英雄选择界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { BattleTeamUtil } from "../../battleTeam/utils/BattleTeamUtil";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { HeroModule } from "../HeroModule";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "./HeroRebornPutDownPanel";

export interface IHeroSelectViewData {
	originUuid: string;
	// 英雄列表。默认英雄模块的数据
	heroList?: Hero_GameDef_S2C[];
	/**根据uuid获取英雄信息函数，默认取英雄值 */
	getHeroInfoFunc?: (uuid: string) => Hero_GameDef_S2C;
	// 点击下阵回调。默认是原界面逻辑
	clickPutDownBtnFunc?: () => void;
	// 点击继承回调。默认是原界面逻辑
	clickOkBtnFunc?: (targetUuid: string) => void;

	/**队伍ID，用于玩家自己的多队伍英雄操作 */
	battleTeamId?: number;
	/**模块ID，用于玩家自己的多队伍英雄操作，与battleTeamId参数配合使用 */
	battleTeamModuleId?: number;
	/**多队伍英雄强制展示默认上阵图标 */
	battleTeamForceShowDefaultPosImg?: boolean;

	/**修改英雄身上的pos */
	posFun?: (uuid: string) => number
}

@RefClass
export class HeroSelectView extends BasePanel {
	protected _heroList: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
	protected _filterTabBar: TabBarComponent;
	protected _closeBtn: CommonButtonComponent;

	protected _curIndex: number;
	protected _allHero: Hero_GameDef_S2C[] = [];

	protected _tips: cc.Label;
	protected _originHeroItem: BaseItem;
	protected _targetHeroItem: BaseItem;
	protected _putDownBtn: CommonButtonComponent;
	protected _okBtn: CommonButtonComponent;
	protected item_mask: cc.Node;

	protected _param: IHeroSelectViewData;
	protected targetUuid: string = "";

	public constructor() {
		super();
		this.skinName = "hero/prefabs/heroChangePutDownConfirmPanel";
		this.isOpaque = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
		this._heroList.setItemComponent(HeroFormationViewHeroItemComponent);
		this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

		this._tips = this.ResBase.getComponent("tips", cc.Label);
		this._originHeroItem = this.ResBase.getComponent("originHeroItem", BaseItem);
		this._targetHeroItem = this.ResBase.getComponent("targetHeroItem", BaseItem);
		this._putDownBtn = this.ResBase.getComponent("putDownBtn", CommonButtonComponent);
		this._okBtn = this.ResBase.getComponent("okBtn", CommonButtonComponent);
		this.item_mask = this.ResBase.getNode("item_mask");

		this._originHeroItem.touchEnable = true;
		this._originHeroItem.actionType = EntityActionType.Detial;
		this._originHeroItem.isShowNameLabel = true;
		this._originHeroItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
		this._originHeroItem.isShowNumLabel = false;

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

			if (this._param?.battleTeamId && this._param?.battleTeamModuleId) {
				let modeleId = this._param.battleTeamModuleId;
				let teamA = BattleTeamModule.Ins.getHeroFormationTeamId(modeleId, a.uuid);
				let teamB = BattleTeamModule.Ins.getHeroFormationTeamId(modeleId, b.uuid);
				if (teamA != teamB) return teamA != -1 && teamB != -1 ? (teamA - teamB) : (teamB - teamA);
				let posA = BattleTeamModule.Ins.getTeamHeroPos(modeleId, teamA, a.uuid);
				let posB = BattleTeamModule.Ins.getTeamHeroPos(modeleId, teamB, b.uuid);
				if (posA != posB) return posA && posB ? (posA - posB) : (posB - posA);
			} else {
				if (a.pos != b.pos) return a.pos && b.pos ? a.pos - b.pos : b.pos - a.pos;
			}
			if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
			if (a.starLevel != b.starLevel) return b.starLevel - a.starLevel;
			if (a.level != b.level) return b.level - a.level;
			return a.code - b.code;
		});
	}

	public initRunData(args?: IHeroSelectViewData) {
		super.initRunData(args);
		this._param = args;

		this._updateAllHero();
		this._filterTabBar.setIndex(TabBarComponent.NONE);
	}

	protected addEvents(): void {
		super.addEvents();
		this._putDownBtn.addListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
		this._okBtn.addListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._putDownBtn.removeListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
		this._okBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	protected _onClickOkBtn(): void {
		if (!this.targetUuid) {
			PopMgr.Ins.show(i18n("未选中队士！"));
			return;
		}

		//不允许
		if (HeroModule.Ins.isHeroInResetState(this._param.originUuid) || HeroModule.Ins.isHeroInResetState(this.targetUuid)) {
			this.close();
			return;
		}

		if (this._param.clickOkBtnFunc) {
			this._param.clickOkBtnFunc(this.targetUuid);
		} else {
			HeroModule.Ins.dispatchEvent(EHeroEventType.ChangePutDown, this._param.originUuid, this.targetUuid);
		}

		this.close();
	}

	protected _onClickPutDownBtn(): void {
		if (this._param.clickPutDownBtnFunc) {
			this._param.clickPutDownBtnFunc();
		} else {
			let onPosCount = HeroModule.Ins.onPosCount;
			if (this._param.battleTeamId != undefined && this._param.battleTeamModuleId != undefined) {
				onPosCount = BattleTeamModule.Ins.getTeamFormationHeroNum(this._param.battleTeamModuleId, this._param.battleTeamId);
			}
			if (onPosCount > 1) {
				let uuid = this._param.originUuid;
				if (HeroUtils.isCanRebornPutDownHero(uuid)) {
					let param: IHeroRebornPutDownPanelData = {
						heroUuid: uuid,
					};
					UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
				} else {
					HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, uuid);
				}
			} else {
				PopMgr.Ins.show(i18n("不能下阵所有队士"));
			}
		}

		this.close();
	}

	public updateView(arg?: IHeroSelectViewData): void {
		super.updateView(arg);

		this._updateHeroItem();
	}

	protected _updateHeroItem() {
		let getHeroInfoFunc: (uuid: string) => Hero_GameDef_S2C = null;
		if (this._param.getHeroInfoFunc) {
			getHeroInfoFunc = this._param.getHeroInfoFunc;
		} else {
			getHeroInfoFunc = HeroModule.Ins.getHero.bind(HeroModule.Ins);
		}

		let originHeroInfo = getHeroInfoFunc(this._param.originUuid);
		let originHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: originHeroInfo.code, originData: originHeroInfo }) as HeroDataLoader;
		let originHeroName = originHeroLoader.name;
		this._originHeroItem.loader = originHeroLoader;

		let targetHeroInfo = getHeroInfoFunc(this.targetUuid);
		if (targetHeroInfo) {
			this.item_mask.active = false;
			this._targetHeroItem.node.active = true;

			let targetHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: targetHeroInfo.code, originData: targetHeroInfo }) as HeroDataLoader;
			let targetHeroName = targetHeroLoader.name;
			this._targetHeroItem.loader = targetHeroLoader;

			// this._tips.string = `将<color=#e74e35>${originHeroName}</c>的等级装备无损转换至<color=#e74e35>${targetHeroName}</color>`;
			this._tips.string = i18n`将${originHeroName}的等级装备100%转移至${targetHeroName}`;
		} else {
			this.item_mask.active = true;
			this._targetHeroItem.node.active = false;
			this._tips.string = "";
		}
	}

	protected _updateHeroList(): void {
		let dataList: IHeroFormationViewHeroItemComponentData[] = [];
		let heroList = this._allHero;
		let getHeroInfoFunc: (uuid: string) => Hero_GameDef_S2C = null;
		if (this._param.getHeroInfoFunc) {
			getHeroInfoFunc = this._param.getHeroInfoFunc;
		} else {
			getHeroInfoFunc = HeroModule.Ins.getHero.bind(HeroModule.Ins);
		}
		let filteredHeroList = heroList.filter((hero, index) => {
			if (hero.uuid == this._param.originUuid) return false;

			let heroLO = HeroLO.get(hero.code);
			let profession = heroLO.profession
			if (heroLO.isVoidHero && hero.boundHeroUuid) {
				let bindHero = getHeroInfoFunc(hero.boundHeroUuid)
				if (bindHero) {
					profession = HeroLO.get(bindHero.code).profession
				}
			}
			if (profession) {
				return this._curIndex == TabBarComponent.NONE || this._curIndex == 0 || this._curIndex == profession
			}
			return false;
		});


		let isBattleTeam = this._param?.battleTeamId != undefined && this._param?.battleTeamModuleId != undefined;
		for (let i = 0; i < filteredHeroList.length; i++) {
			let heroUuid = filteredHeroList[i].uuid;
			let teamId: number;
			let teamPos: number;
			let forceShowDefaultPosImg = false;
			if (isBattleTeam) {
				let moduleId = this._param.battleTeamModuleId;
				if (BattleTeamUtil.isBattleTeamModuleUnlock(moduleId, false)) {
					teamId = BattleTeamModule.Ins.getHeroFormationTeamId(moduleId, heroUuid);

					forceShowDefaultPosImg = !!this._param.battleTeamForceShowDefaultPosImg;
					if (forceShowDefaultPosImg) {
						teamPos = BattleTeamModule.Ins.getTeamHeroPos(moduleId, teamId, heroUuid);
					}
				}
			}
			let heroInfo = getHeroInfoFunc(heroUuid);

			let heroPos = isBattleTeam ? (teamPos ?? 0) : (heroInfo?.pos ?? 0)
			if (this._param?.posFun) {
				heroPos = this._param.posFun(heroUuid);
			}

			dataList.push({
				hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo?.code, uuid: heroUuid, originData: heroInfo },
				onSelect: this._onHeroSelect.bind(this),
				formationPos: heroPos,
				onFormationTeamId: forceShowDefaultPosImg ? undefined : teamId,
			});
		}
		this._heroList.replaceAll([].concat(dataList));
		this._heroList.emptyTip.active = dataList.length == 0;
	}

	/**
	 * 选中英雄
	 * @param data
	 * @returns
	 */
	protected _onHeroSelect(uuid: string): void {
		let onPosHero: Hero_GameDef_S2C[] = []
		if (this._param.battleTeamId != undefined && this._param.battleTeamModuleId != undefined) {
			onPosHero = BattleTeamModule.Ins.getModuleTeamList(this._param.battleTeamModuleId, this._param.battleTeamId)
		} else {
			onPosHero = HeroModule.Ins.getOnPosHerosInfo()
		}
		for (let hero in onPosHero) {
			let item = onPosHero[hero]
			if (item.uuid != this._param.originUuid && HeroModule.Ins.voidBindMap[item.uuid]) {
				if (HeroModule.Ins.voidBindMap[item.uuid] == uuid) {
					PopMgr.Ins.show(`虚空队士和其羁绊队士不能一起上阵`)
					return
				}
			}
		}

		this.targetUuid = uuid;
		this._updateHeroItem();
	}

	protected onClose() {
		this.targetUuid = "";
		this._allHero.length = 0;

		super.onClose();
	}
}
