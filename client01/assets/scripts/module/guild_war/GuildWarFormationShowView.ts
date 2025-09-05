import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../hero/items/HeroFormationChangePosItemComp";
import { CanyonFormationHeroItemItem } from "../canyon/components/CanyonFormationHeroItemItem";
import { CanyonFormationHeroItemItemVo } from "../canyon/vos/CanyonFormationHeroItemItemVo";
import { GuildBaseView } from "../guild/GuildBaseView";

export interface IGuildWarFormationShowViewData {
	heroList: List<Hero_GameDef_S2C>;
	onClickItemCb: () => void;
}

/**该类用于玩家主阵容的操作 */
@RefClass
export class GuildWarFormationShowView extends GuildBaseView {
	private _closeBtn: CommonButtonComponent;
	private _tabBar: TabBarComponent;
	private _list: ScrollerListComponent<CanyonFormationHeroItemItemVo>;
	private _formationComp: HeroFormationChangePosItemComp;
	// private _fightNum: cc.Label;
	private _helpBtn: CommonButtonComponent;

	private _currentIndex: number;

	private _data: IGuildWarFormationShowViewData;

	private _heroList: Hero_GameDef_S2C[];

	public constructor() {
		super();
		this.skinName = `guild_war/prefabs/view/guild_war_formation_show_view`;
		this.isOpaque = true;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node): void {
		super.init(root);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._tabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._list = this.ResBase.getComponent("content", ScrollerListComponent);
		this._list.setItemComponent(CanyonFormationHeroItemItem);
		this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
		this._formationComp.blockTouch = true;
		// this._fightNum = this.ResBase.getComponent("fightNum", cc.Label);
		this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
		this.ResBase.getNode("fightGroup").active = false;

		this._initTabBar();
	}

	public initRunData(): void {
		super.initRunData();
		this._heroList = undefined;
	}

	public updateView(args?: IGuildWarFormationShowViewData): void {
		super.updateView(args);
		this._data = args;
		// 更新上方阵容信息
		this._updateFormation();
		// 更新下方英雄列表信息
		this._tabBar.setIndex(TabBarComponent.NONE);
		// // 更新战力
		// this._updateFightNum();
		// 不是主阵容的没办法确定战力，所以不显示
		// this._fightNum.node.parent.active = false;
	}

	private _updateFormation(): void {
		let formationData: IHeroFormationChangePosItemCompData;
		// if (this._data?.moduleId) {
		//     let moduleId = this._data.moduleId;
		//     let localData = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
		//     let uuid2PosMap: { [uuid: string]: number } = {};
		//     localData?.heroList?.forEach((heroInfo) => {
		//         uuid2PosMap[heroInfo.uuid] = heroInfo.pos;
		//     })
		//     formationData = {
		//         uuid2PosMap: uuid2PosMap,
		//     }
		// } else {
		//     formationData = {
		//         uuid2PosMap: HeroModule.Ins.getUuid2BattlePosMap(),
		//     }
		// }

		let uuid2PosMap: { [uuid: string]: number } = {};
		this._data.heroList.forEach((heroInfo: Hero_GameDef_S2C) => {
			uuid2PosMap[heroInfo.uuid] = heroInfo.pos;
		});

		formationData = {
			uuid2PosMap: uuid2PosMap,
			getHeroInfoFunc: (uuid) => {
				let hero = {
					code: 0,
					level: 0,
					sectionLevel: 0,
					dermaCode: 0,
				};
				this._data.heroList.forEach((e) => {
					if (e.uuid == uuid) {
						hero.code = e.code;
						hero.level = e.level;
						hero.sectionLevel = e.sectionLevel;
						hero.dermaCode = e.dermaCode;
					}
				});
				return hero;
			},
		};

		// formationData.onHeroPutOn = this._onPutOnHero.bind(this);
		// formationData.onHeroPutDown = this._onPutDownHero.bind(this);
		// formationData.onHeroSwap = this._onFormationChange.bind(this);
		// formationData.tryHeroPutDown = this._tryPutDownHero.bind(this);
		this._formationComp.setData(formationData);
	}

	// /**更新战力 */
	// private _updateFightNum(): void {
	// 	this._fightNum.string = NumberFormatUtils.formatNumStyle1(PlayerModule.Ins.playerInfo.fightCap);
	// }

	private _updateTab(index: number): void {
		this._currentIndex = index;
		this._updateHeroList();
	}

	private _initTabBar(): void {
		let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
		let dataList: ITabBarItemData[] = [];
		for (let i = 0; i < filterTypeList.length; i++) {
			let profession = filterTypeList[i];
			dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
		}
		this._tabBar.canDisselect = true;
		this._tabBar.onItemSelectCallback = this._updateTab.bind(this);
		this._tabBar.setData(dataList);
	}

	private _updateHeroList(): void {
		let dataList: CanyonFormationHeroItemItemVo[] = [];
		let heroList = this.heroList;
		let uuidMap = {}
		heroList.forEach(e => {
			uuidMap[e.uuid] = e
		})
		let filteredHeroList = heroList.filter((hero: Hero_GameDef_S2C, index: number) => {
			let heroLO = HeroLO.get(hero.code);
			let profession = heroLO.profession
			if (heroLO.isVoidHero && hero.boundHeroUuid) {
				let bindHero = uuidMap[hero.boundHeroUuid]
				if (bindHero) {
					profession = HeroLO.get(bindHero.code).profession;
				}
			}
			if (profession) {
				return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == profession
			}
			return false;
		});

		for (let i = 0; i < filteredHeroList.length; i++) {
			let filteredHero = filteredHeroList[i];
			dataList.push({
				hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid },
				onSelect: this._onHeroSelect.bind(this),
				formationPos: this._formationComp.getCurPosByUuid(filteredHero.uuid),
			});
		}
		this._list.replaceAll([].concat(dataList));
		this._list.emptyTip.active = dataList.length == 0;
	}

	private get heroList(): Hero_GameDef_S2C[] {
		if (!this._heroList) {
			this._heroList = [];
			let allHeroList = this._data.heroList;
			allHeroList.forEach((hero) => {
				this._heroList.push(hero);
			});
			this._heroList.sort((infoA, infoB) => {
				let heroLOA = HeroLO.get(infoA.code);
				let heroLOB = HeroLO.get(infoB.code);
				if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? infoA.pos - infoB.pos : infoB.pos - infoA.pos;
				if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
				if (infoA.level != infoB.level) return infoB.level - infoA.level;
				if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
				return infoA.code - infoB.code;
			});
		}
		return this._heroList;
	}

	private _onHeroSelect(uuid: string, index: number): void {
		if (this._data.onClickItemCb) {
			this._data.onClickItemCb();
		}

		// this._formationComp.operateHero(uuid);
		// this._updateHeroList();
	}

	public addEvents(): void {
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
		this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);

		// PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerFightUpdate, this._updateFightNum, this);

		// HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this._updateHeroList, this);

		// HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
		// HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
		// HeroModule.Ins.addListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
	}

	public removeEvents(): void {
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
		this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);

		// PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerFightUpdate, this._updateFightNum, this);

		// HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this._updateHeroList, this);

		// HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
		// HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
		// HeroModule.Ins.removeListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
	}

	private _onClickHelpBtn(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.Formation,
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	// private _onFormationChange(): void {
	// 	this._updateHeroList();
	// 	this._changeFormation();
	// }

	// /**改变阵容 */
	// private _changeFormation(): void {
	// 	let curFormationState = this._formationComp.getCurFormationState();
	// 	if (this._data?.moduleId) {
	// 		TeamFormationModule.Ins.changeModuleHeroList(this._data.moduleId, curFormationState.formation);
	// 	} else {
	// 		HeroProxy.Ins.HeroChangeFormationRequest(
	// 			{
	// 				formation: curFormationState.formation,
	// 			},
	// 			[]
	// 		);
	// 	}
	// }

	// private _onPutOnHero(uuid: string): void {
	// 	this._updateHeroList();
	// 	HeroProxy.Ins.HeroPutOnRequest({ uuid: uuid }, []);
	// }

	// private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
	// 	this._updateHeroList();
	// 	HeroProxy.Ins.HeroPutDownRequest({ uuid: uuid, type: extParam.type, newUuid: extParam.replaceHeroUuid }, [
	// 		() => {
	// 			// 无损换将会更新英雄信息，这里要刷新下模型
	// 			this._formationComp.updateModels();
	// 		},
	// 	]);
	// }

	// private _tryPutDownHero(uuid: string): void {
	// 	if (HeroUtils.isCanLosslessPutDownHero()) {
	// 		// let param: IHeroChangePutDownPanelData = {
	// 		//     heroUuid: uuid
	// 		// }
	// 		// UIMgr.Ins.open(HeroChangePutDownPanel, UILayerType.View, param);

	// 		let param: IHeroSelectViewData = {
	// 			originUuid: uuid,
	// 		};
	// 		UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
	// 	} else if (HeroUtils.isCanRebornPutDownHero(uuid)) {
	// 		if (HeroModule.Ins.onPosCount > 1) {
	// 			let param: IHeroRebornPutDownPanelData = {
	// 				heroUuid: uuid,
	// 			};
	// 			UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
	// 		} else {
	// 			PopMgr.Ins.show("不能下阵所有队士");
	// 		}
	// 	} else {
	// 		this._onNormalPutDown(undefined, undefined);
	// 	}
	// }

	// private _onNormalPutDown(target: HeroModule, args: any[]): void {
	// 	this._formationComp.confirmPutDown({ type: HeroPutDownType_Hero_Enum.Normal });
	// }

	// private _onRebornPutDown(target: HeroModule, args: any[]): void {
	// 	this._formationComp.confirmPutDown({ type: HeroPutDownType_Hero_Enum.Rollback });
	// }

	// private _onChangePutDown(target: HeroModule, args: any[]): void {
	// 	let newUuid = args[0];
	// 	this._formationComp.confirmPutDown({ type: HeroPutDownType_Hero_Enum.Change, replaceHeroUuid: newUuid });
	// }
}
