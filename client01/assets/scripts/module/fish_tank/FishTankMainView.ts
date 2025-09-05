import { RefClass } from "../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { FishTankModule } from "./FishTankModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { UIMgr } from "../../core/manager/UIMgr";
import { FishTankUpInfoItemVo } from "./vos/FishTankUpInfoItemVo";
import { FishTankUpInfoItem } from "./components/FishTankUpInfoItem";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { FishTankFishItemVo } from "./vos/FishTankFishItemVo";
import { FishTankFishItem } from "./components/FishTankFishItem";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { FishTankMainViewVo } from "./vos/FishTankMainViewVo";
import { FishTypeLO } from "../../config/FishTypeLO";
import { FishingModule } from "../fishing/FishingModule";
import { FishingBoxUpgradeLO } from "../../config/FishingBoxUpgradeLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { FishInfos_FishTank_S2C, FishTankClientInfo_FishTank_S2C, FishTankUpGrade_FishTank_C2S } from "../../proxy/proto/FishTankProto";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { FishTankProxy } from "../../proxy/proxy/FishTankProxy";
import { FishTankEventType } from "./types/FishTankEventType";
import { List } from "../../extension/basecore/List";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { resource } from "../../extension/resources/ResourceManager";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { FishModelComponent } from "../fishing/component/FishModelComponent";
import { Fish_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ISummonerDestinyAttrPanelData, SummonerDestinyAttrPanel } from "../summoner/views/SummonerDestinyAttrPanel";
import { NoticeType } from "../notice/NoticeType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { BattleFormationModule } from "../battleFormation/BattleFormationModule";
import { BattleFormationModuleEventType } from "../battleFormation/types/BattleFormationModuleEventType";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { BattleFormationProxyCallEnum } from "../battleFormation/types/BattleFormationEnum";
import { FishEquipRefreshAttrInfo_Fishing_S2C } from "../../proxy/proto/FishingProto";

@RefClass
export class FishTankMainView extends BasePanel {
	private readonly MaxType: number = 5;

	private _resourceBarComponent: ResourceBarComponent;
	private fish_up_info_list: ScrollerListComponent<FishTankUpInfoItemVo>;
	private fish_tab_bar: TabBarComponent;
	private fish_list: ScrollerListComponent<FishTankFishItemVo>;
	private attr_btn: CommonButtonComponent;
	private back_btn: CommonButtonComponent;
	private upgrade_btn: ColorCostBtnComponent;
	private fullLevel_img: cc.Node;
	private fullLevel_tip: cc.Node;
	private fish_tank_gp: cc.Node;

	private _data: FishTankMainViewVo = null;
	//
	private _module: FishTankModule = FishTankModule.Ins;
	// 当前选中
	private curSelectFishType = 1;
	// 鱼游动tween缓存
	private tweentList: List<cc.Tween> = new List<cc.Tween>()
	//
	private _loader: number = 0;
	// 鱼节点缓存
	private fishObjectList: List<cc.Node> = new List<cc.Node>()

	private tabNoticeType = [NoticeType.FishTankType1, NoticeType.FishTankType2, NoticeType.FishTankType3, NoticeType.FishTankType4];

	constructor() {
		super();
		this.skinName = "fish_tank/prefabs/fish_tank_main_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.fish_up_info_list = this.ResBase.getComponent("fish_up_info_list", ScrollerListComponent);
		this.fish_up_info_list.setItemComponent(FishTankUpInfoItem);
		this.fish_tab_bar = this.ResBase.getComponent("fish_tab_bar", TabBarComponent);
		this.fish_list = this.ResBase.getComponent("fish_list", ScrollerListComponent);
		this.fish_list.setItemComponent(FishTankFishItem);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.attr_btn = this.ResBase.getComponent("attr_btn", CommonButtonComponent);
		this.upgrade_btn = this.ResBase.getComponent("upgrade_btn", ColorCostBtnComponent);
		this.fullLevel_img = this.ResBase.getNode("fullLevel_img");
		this.fullLevel_tip = this.ResBase.getNode("fullLevel_tip");
		this.fish_tank_gp = this.ResBase.getNode("fish_tank_gp");
		this._resourceBarComponent = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
	}

	private initTabbar() {
		let data: ITabBarItemData[] = [];
		FishTypeLO.store.foreach((type: number, typeCfg: FishTypeLO, index: number) => {
			if (type < this.MaxType) {
				data.push({
					text: typeCfg.name,
					background: "fish_tank/ui/ui_atlas/dy_img_yeqian",
					backgroundSelected: "fish_tank/ui/ui_atlas/gonghui_img_anniu1",
					notice: this.tabNoticeType[index],
					index: type,
					// noticeParams: { scale: 0.8 },
				})
			}
		})

		this.fish_tab_bar.onItemSelectCallback = this.onTabbarTap.bind(this);
		this.fish_tab_bar.setData(data);
		this.fish_tab_bar.setIndex(1, this.onTabbarTap.bind(this));
	}

	public onTabbarTap(type: number) {
		if (type == this.curSelectFishType) {
			return;
		}

		this.curSelectFishType = type;
		this._updateFishList(this.curSelectFishType);
		this._updateUpList();
	}

	private _breederAttrValue: number = 0;

	public initRunData(args: FishTankMainViewVo) {
		super.initRunData(args);
		this._data = args;
		this.initTabbar();

		for (let i = 0, lenI = FishingModule.Ins.fishEquipInfoList.length || 0; i < lenI; i++) {
			let currentAttr: List<FishEquipRefreshAttrInfo_Fishing_S2C> = FishingModule.Ins.fishEquipInfoList.get(i).currentAttr;
			for (let j = 0, lenJ = currentAttr?.length; j < lenJ; j++) {
				let attrType = currentAttr.get(j).type;
				if (attrType == 520) {
					this._breederAttrValue = currentAttr.get(j).value;
					break;
				}
			}

			if (this._breederAttrValue != 0) {
				break;
			}
		}
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.attr_btn.addListener(BtnEventType.OnTouchEnd, this._onAttrBtnTouchEndHandler, this);
		this.upgrade_btn.addListener(BtnEventType.OnTouchEnd, this._onUpgradeBtnTouchEndHandler, this);

		this._module.addListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
		BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);
		BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.ModifyBattleFormationTeamRResponse, this._onModifyBattleFormationTeamRResponse, this);

		FishTypeLO.store.foreach((type: number, typeCfg: FishTypeLO, index: number) => {
			if (type < this.MaxType) {
				NoticeMgr.Ins.registerCB(this.tabNoticeType[index], this._checkFishTabRp, this);
				NoticeMgr.Ins.updateNotice(this.tabNoticeType[index], typeCfg);
			}
		})
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.attr_btn.removeListener(BtnEventType.OnTouchEnd, this._onAttrBtnTouchEndHandler, this);
		this.upgrade_btn.removeListener(BtnEventType.OnTouchEnd, this._onUpgradeBtnTouchEndHandler, this);

		this._module.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
		BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);
		BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.ModifyBattleFormationTeamRResponse, this._onModifyBattleFormationTeamRResponse, this);

		FishTypeLO.store.foreach((type: number, typeCfg: FishTypeLO, index: number) => {
			if (type < this.MaxType) {
				NoticeMgr.Ins.removeCB(this.tabNoticeType[index]);
			}
		})
	}

	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	/**打开总属性 */
	private _onAttrBtnTouchEndHandler() {
		let attrDic = new Dictionary<number, number>();

		let fishTankLevel = this._getShowTankLevel();
		let showFishs = this._getShowFishs();

		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankLevel);
		showFishs.forEach((fish) => {
			fish.attr.foreach((type: number, num: number) => {
				let attrValue = (num + num * (upgradeCfg.attributeBonuses / 10000)) * (1 + (this._breederAttrValue / 10000));
				if (attrDic.contains(type)) {
					attrDic.overlay(type, attrDic.getValue(type) + attrValue);
				} else {
					attrDic.add(type, attrValue);
				}
			})
		})

		if (attrDic.length == 0) {
			PopMgr.Ins.show(i18n("暂无属性"));
			return;
		}

		let param: ISummonerDestinyAttrPanelData = {
			attrDic: attrDic
		};
		UIMgr.Ins.open(SummonerDestinyAttrPanel, UILayerType.View, param);
	}

	/**升级置物坊 */
	private _onUpgradeBtnTouchEndHandler() {
		let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);

		if (!upgradeCfg) {
			return;
		}

		if (upgradeCfg.nextLevel < 1) {
			PopMgr.Ins.show(i18n("已满级"))
			return;
		}

		let costInfo = FishTankModule.Ins.getUpgradeCostInfoByUuid(this._data.heroUuid);
		let costLoader = costInfo.cost;
		if (costLoader && !EntityDataLoader.Ins.checkEnough([[costLoader.type, costLoader.code, costLoader.num]])) {
			PopMgr.Ins.show(i18n("货币不足"))
			return;
		}

		let c2s: FishTankUpGrade_FishTank_C2S = new FishTankUpGrade_FishTank_C2S();
		c2s.heroUuid = this._data.heroUuid;
		FishTankProxy.Ins.FishTankUpGradeRequest(c2s, [costInfo.isDoBreak]);
	}

	/**
	 * 置物坊信息更新回调
	 * @param target 
	 * @param args 
	 * @returns 
	 */
	private _onFishTankClientInfoUpdateHandler(target: FishTankModule, args: [FishTankClientInfo_FishTank_S2C]) {
		let info = args[0];
		if (info.heroUuid != this._data.heroUuid) {
			return;
		}

		this._updateFishList(this.curSelectFishType);
		this._updateUpList();
		this._updateBtnCost();
		this._clearFishTank();
		this._loadFish();
		this._updateResourceBar();

		FishTypeLO.store.foreach((type: number, typeCfg: FishTypeLO, index: number) => {
			if (type < this.MaxType) {
				NoticeMgr.Ins.registerCB(this.tabNoticeType[index], this._checkFishTabRp, this);
				NoticeMgr.Ins.updateNotice(this.tabNoticeType[index], typeCfg);
			}
		})
	}

	/**多队伍信息更新 */
	private _onBattleFormationInfoUpdate(): void {
		this._updateFishList(this.curSelectFishType);
		this._clearFishTank();
		this._loadFish();
	}

	/**修改多队伍接口返回 */
	private _onModifyBattleFormationTeamRResponse(target: BattleFormationModule, args: any[]): void {
        let callInfo: { source: string } = args[1];
        if (callInfo?.source) {
            switch (callInfo.source) {
                case BattleFormationProxyCallEnum.ChangeFish:
					PopMgr.Ins.show("更换成功");
                    break;
				case BattleFormationProxyCallEnum.PutDownFish:
					PopMgr.Ins.show("卸下成功");
					break;
            }
        }
    }

	/**
	 * 检测tab按钮红点
	 * @param typeCfg 
	 * @returns 
	 */
	private _checkFishTabRp(typeCfg: FishTypeLO) {
		if (this._data.showFishInfos || this._data.teamId) return false;

		let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);

		if (!upgradeCfg) {
			return false;
		}

		let posNum = 0;
		for (let i = 0, len = upgradeCfg.fishCfg.length; i < len; i++) {
			let info: number[] = upgradeCfg.fishCfg[i];
			let type = info[0];
			let num = info[1];
			if (type == typeCfg.type) {
				posNum = num;
				break;
			}
		}

		if (!this._module.checkFishTankPutInOneType(this._data.heroUuid, typeCfg.type, posNum)) {
			return false;
		}

		let fishList = this._module.getFishByType(typeCfg.type);
		if (fishList.length == 0) {
			return false;
		}

		for (let i = 0, len = fishList.length; i < len; i++) {
			let fishTmp = fishList.get(i);
			if (!this._module.isInFishTank(fishTmp.uuid)) {
				return true;
			}
		}

		return false;
	}

	public updateView(args: any): void {
		super.updateView(args);

		this._updateFishList(this.curSelectFishType);
		this._updateUpList();
		this._updateBtnCost();
		this._updateResourceBar();
		this._loadFish();

		FishTypeLO.store.foreach((type: number, typeCfg: FishTypeLO, index: number) => {
			if (type < this.MaxType) {
				NoticeMgr.Ins.updateNotice(this.tabNoticeType[index], typeCfg);
			}
		})
	}

	/**
	 * 更新鱼列表
	 * @param fishType 
	 */
	private _updateFishList(fishType: number) {
		if (!this._data) {
			return;
		}

		let typeDic = this._module.tankLevelFishTypeNumMap.getValue(fishType);
		let maxNum = typeDic.getValueByIndex(typeDic.length - 1);

		let numLevelMap = new Dictionary<number, number>();
		typeDic.foreach((level: number, num: number, index: number) => {
			if (!numLevelMap.contains(num)) {
				numLevelMap.add(num, level);
			}
		});

		let minShowNum = 4;
		let dataProvider: FishTankFishItemVo[] = [];
		for (let i = 0; i < Math.max(maxNum, minShowNum); i++) {
			let vo = new FishTankFishItemVo();
			vo.breederAttrValue = this._breederAttrValue;
			vo.pos = i + 1;
			// 是否为空（仅做占位展示）
			if (i >= maxNum && i < minShowNum) {
				vo.isNull = true;
			} else {
				vo.isNull = false;
			}
			vo.unlockLevel = numLevelMap.getValue(i + 1);
			vo.heroUuid = this._data.heroUuid;
			vo.fishType = this.curSelectFishType;

			vo.teamId = this._data.teamId;
			vo.justShowFish = !!this._data.showFishInfos;
			if (vo.justShowFish) {
				vo.showFishTankLevel = this._data.showFishInfos.level || 1;
				let typeFishInfo = this._data.showFishInfos.fishInfo?.getValue(this.curSelectFishType);
				vo.showFish = typeFishInfo?.getValue(vo.pos);
			}

			dataProvider.push(vo);
		}

		this.fish_list.dataProvider = dataProvider;
	}

	/**
	 * 更新升级信息
	 * @param fishType 
	 */
	private _updateUpList() {
		if (!this._data) {
			return;
		}

		let fishTankLevel = this._getShowTankLevel();

		let dataProvider: FishTankUpInfoItemVo[] = [];
		let curLevelUpgradeCfg = FishingBoxUpgradeLO.get(fishTankLevel);
		let nextLevelUpgradeCfg = FishingBoxUpgradeLO.get(curLevelUpgradeCfg.nextLevel);

		let vo1 = new FishTankUpInfoItemVo();
		vo1.index = 0;
		vo1.str1 = i18n("当前");
		vo1.str2 = i18n(fishTankLevel + "级");
		vo1.str3 = nextLevelUpgradeCfg ? i18n(nextLevelUpgradeCfg.level + "级") : "";
		dataProvider.push(vo1);

		(<any[]>curLevelUpgradeCfg?.fishCfg)?.forEach((info: number[], index: number) => {
			let type = info[0];
			let num = info[1];
			let typeCfg = FishTypeLO.get(type);

			let vo = new FishTankUpInfoItemVo();
			vo.index = index + 1;
			vo.str1 = typeCfg.name;
			vo.str2 = i18n(num + "个");
			dataProvider.push(vo);
		});

		this.fullLevel_img.active = false;
		if (nextLevelUpgradeCfg) {
			(<any[]>nextLevelUpgradeCfg.fishCfg).forEach((info: number[], index: number) => {
				let num = info[1];
				let vo = dataProvider[index + 1];
				vo.str3 = i18n(num + "个");
			});
		} else {
			this.fullLevel_img.active = true;
		}

		if (curLevelUpgradeCfg.attributeBonuses) {
			let vo2 = new FishTankUpInfoItemVo();
			vo2.index = 0;
			vo2.str1 = i18n("置物坊内面具");
			vo2.str2 = i18n`全属性+${curLevelUpgradeCfg ? curLevelUpgradeCfg.attributeBonuses / 10000 : 0}%`;
			vo2.str3 = nextLevelUpgradeCfg ? i18n`全属性+${nextLevelUpgradeCfg.attributeBonuses / 10000}%` : "";
			dataProvider.push(vo2);
		}

		this.fish_up_info_list.dataProvider = dataProvider;
	}

	/**
	 * 更新按钮
	 */
	private _updateBtnCost() {
		if (!this._data) {
			return;
		}

		if (this._data.showFishInfos || this._data.teamId) {
			this.fullLevel_tip.active = false;
			this.upgrade_btn.node.active = false;
			return;
		}

		let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
		let upgradeCfg: FishingBoxUpgradeLO = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);
		if (upgradeCfg.nextLevel > 0) {
			this.fullLevel_tip.active = false;
			this.upgrade_btn.node.active = true;

			let costInfo = FishTankModule.Ins.getUpgradeCostInfoByUuid(this._data.heroUuid);
			if (costInfo.cost) {
				this.upgrade_btn.costNode.active = true;
				this.upgrade_btn.costBg.node.active = true;
				this.upgrade_btn.string = i18n(costInfo.desc);

				let costLoader = costInfo.cost;
				this.upgrade_btn.cost = { type: costLoader.type, code: costLoader.code, num: costLoader.num };
				if (EntityDataLoader.Ins.checkEnough([[costLoader.type, costLoader.code, costLoader.num]]) && upgradeCfg.nextLevel > 0) {
					if (costInfo.isDoBreak) {
						this.upgrade_btn.color = BTN_COLOR.PURPLE;
					} else {
						this.upgrade_btn.color = BTN_COLOR.YELLOW;
					}
				} else {
					this.upgrade_btn.color = BTN_COLOR.GRAY;
				}
			} else {
				this.upgrade_btn.costNode.active = false;
				this.upgrade_btn.costBg.node.active = false;
				this.upgrade_btn.string = "";
			}
		} else {
			this.fullLevel_tip.active = true;
			this.upgrade_btn.node.active = false;
		}
	}

	private _updateResourceBar(): void {
		let costInfo: { [code: number]: number } = {};
		for (let i = 0, len = FishingBoxUpgradeLO.store.length; i < len; i++) {
			let upgradeCfg = FishingBoxUpgradeLO.store.getValueByIndex(i);

			let upLevelCost = upgradeCfg.costs?.entites?.get(0);
			if (upLevelCost) {
				costInfo[upLevelCost.code] = upLevelCost.type;
			}

			let breakCost = upgradeCfg.breakOutCosts?.entites?.get(0);
			if (breakCost) {
				costInfo[breakCost.code] = breakCost.type;
				// 找到突破消耗就可以退出了
				break;
			}
		}
		let datas: any[][] = [];
		for (let code in costInfo) {
			datas.push([costInfo[code], +code, true]);
		}
		this._resourceBarComponent.setData({ data: datas });
	}

	/**
	 * 鱼游动
	 */
	private _loadFish() {
		this._stopLoad();
		this._loader = resource.ResourceManager.sInstance.load("fishing/prefabs/fishModel", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
			if (err != null) {
				this.logError("FishModel加载失败");
				this._loader = 0;
				return;
			}

			let showFishs = this._getShowFishs();
			let fishX = 150;
			let fishY = 50;
			let fishIndex = 0;
			showFishs.forEach((fishS2C) => {
				let fish = cc.instantiate(prefab)
				this.fish_tank_gp.addChild(fish);
				// let randomX = RandomUtils.getRandomInt(0, this.fish_tank_gp.width);
				// let randomY = RandomUtils.getRandomInt(0, this.fish_tank_gp.height);
				// fish.position = cc.v3(randomX, randomY, 0)
				// fish.scale = 0.48;
				let fishModel = fish.getComponent(FishModelComponent);
				fishModel.data = fishS2C.code;
				this._module.getRandomFish(fish, this.fish_tank_gp, this.tweentList, [fishX, fishY]);
				fishX += 50;
				fishIndex ++;
				if (fishIndex >= 8 && fishIndex < 9) {
					fishY = 125
					fishX = 180
				}
				this.fishObjectList.push(fish);
			})
		})
	}

	private _getShowTankLevel(): number {
		if (this._data?.showFishInfos) {
			return this._data.showFishInfos.level || 1;
		} else {
			if (this._data.teamId) {
				return BattleFormationModule.Ins.getTeamHeroFishTankLevel(this._data.teamId, this._data.heroUuid);
			} else {
				let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
				return fishTankClientInfoS2C.level;
			}
		}
	}

	private _getShowFishs(): Fish_GameDef_S2C[] {
		let showFishs: Fish_GameDef_S2C[] = [];
		if (this._data?.showFishInfos) {
			this._data.showFishInfos.fishInfo?.foreach((type, fishDic) => {
				fishDic.foreach((pos, fish) => {
					showFishs.push(fish);
				})
			})
		} else if (this._data?.heroUuid) {
			if (this._data.teamId) {
				let uuidInfo = BattleFormationModule.Ins.getTeamHeroMainFishUuidsInfo(this._data.teamId, this._data.heroUuid);
				uuidInfo.foreach((type, mainFishUuids) => {
					for (let i = 0; i < mainFishUuids.length; ++i) {
						let mainFishUuid = mainFishUuids[i];
						if (mainFishUuid) {
							showFishs.push(FishingModule.Ins.getFish(mainFishUuid));
						}
					}
				});
			} else {
				let fishTankClientInfoS2C = this._module.getFishTankClientInfoByUuid(this._data.heroUuid);
				fishTankClientInfoS2C.fishInfos?.foreach((type: number, info: FishInfos_FishTank_S2C) => {
					info?.fishInfo?.forEach((info) => {
						let uuid = info.uuid;
						let fishS2C = FishingModule.Ins.getFish(uuid);
						showFishs.push(fishS2C);
					});
				});
			}
		}
		return showFishs;
	}

	private _stopLoad() {
		if (this._loader) {
			resource.ResourceManager.sInstance.stopLoad(this._loader);
			this._loader = 0;
		}
	}

	private _clearFishTank() {
		while (this.tweentList.length > 0) {
			this.tweentList.pop().stop();
		}
		while (this.fishObjectList.length > 0) {
			this.fishObjectList.pop().destroy();
		}
	}

	protected onClose() {
		this._stopLoad();
		this._clearFishTank();
		this.curSelectFishType = 1;
		this._breederAttrValue = 0;
		super.onClose();
	}
}
