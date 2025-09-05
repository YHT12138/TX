import { BaseModule } from "../../extension/module/BaseModule";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { EHeroEquipEventType } from "./types/EHeroEquipEventType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { HeroEquipUtils } from "./utils/HeroEquipUtils";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { Equip_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EquipProxy } from "../../proxy/proxy/EquipProxy";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { CommonModule } from "../common/CommonModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EquipLO } from "../../config/EquipLO";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { FishTankModule } from "../fish_tank/FishTankModule";
import { FishTankEventType } from "../fish_tank/types/FishTankEventType";
import { FishingModule } from "../fishing/FishingModule";
import { FishingEventType } from "../fishing/FishingEventType";
import { HorseModule } from "../horse/HorseModule";
import { HorseEventType } from "../horse/comp/HorseEventType";

@RefClass
@MVCRegister
export class HeroEquipModule extends BaseModule<EHeroEquipEventType> {
	/**uuid和传承卡映射 */
	private _uuid2EquipMap: Dictionary<string, Equip_GameDef_S2C> = new Dictionary();
	/**英雄装备映射 */
	private _heroUuid2EquipsMap: Dictionary<string, string[]> = new Dictionary();

	/**是否已请求过模块数据 */
	private _requiredModuleData: boolean;

	private static _instance: HeroEquipModule;
	public static get Ins(): HeroEquipModule {
		if (!this._instance) {
			this._instance = new HeroEquipModule();
		}
		return this._instance;
	}

	private constructor() {
		super();
	}

	onLoad(): void { }

	onEnterGame(): void {
		// 注意这里不能清理数据，因为后端在数据量大时会分批推送，推送时机可能早于enterGame
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Equip, this.openHeroEquipMainView);

		this._getModuleData();

		NoticeMgr.Ins.setChildType(NoticeType.EquipmentMenu, [NoticeType.Equip_Main]);
		NoticeMgr.Ins.registerCB(NoticeType.Equip_Main, this._checkFormationHeroEquipRed, this);

		BagModule.Ins.addListener(BagModuleEventType.Update, this._updateEquipRed, this);
		HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this._updateEquipRed, this);
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateEquipRed, this);
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ArtifactListUpdate, this._updateEquipRed, this);
		MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._updateEquipRed, this);
		FishTankModule.Ins.addListener(FishTankEventType.FishTankClientInfoUpdate, this._updateEquipRed, this);
		FishingModule.Ins.addListener(FishingEventType.FishingListUpdate, this._updateEquipRed, this);
		HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._updateEquipRed, this);


		PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this._getModuleData, this);

		this._initData();
	}

	onExitGame(): void {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Equip, this.openHeroEquipMainView);

		NoticeMgr.Ins.removeCB(NoticeType.Equip_Main);

		this._uuid2EquipMap.clear();
		this._heroUuid2EquipsMap.clear();
		this._requiredModuleData = false;

		BagModule.Ins.removeListener(BagModuleEventType.Update, this._updateEquipRed, this);
		HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this._updateEquipRed, this);
		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateEquipRed, this);
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ArtifactListUpdate, this._updateEquipRed, this);
		MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._updateEquipRed, this);
		FishTankModule.Ins.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._updateEquipRed, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingListUpdate, this._updateEquipRed, this);
		HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._updateEquipRed, this);

		PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this._getModuleData, this);

		HeroEquipUtils.clearCache();
	}

	onUpdateData(): void { }

	private _initData(): void {
		let index = 0;
		let equipCodeLength = EquipLO.store.length;
		let timer = TimeMgr.Ins.callInterval(0.2, () => {
			HeroEquipUtils.initEquipUpLevelCfgMapByCode(EquipLO.store.getValueByIndex(index).code);
			index++;
			if (index == equipCodeLength) {
				TimeMgr.Ins.remove(timer);
			}
		});
	}

	private openHeroEquipMainView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Equip);
	}

	private _getModuleData(): void {
		if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Equip, false).allow) {
			// EquipProxy.Ins.GetEquipInfoRequest([]);
			this._requiredModuleData = true;
		}
	}

	public getEquipByUuid(uuid: string): Equip_GameDef_S2C {
		return this._uuid2EquipMap.getValue(uuid);
	}

	/**获取英雄装备，以code大小排序 */
	public getHeroEquips(heroUuid: string): Equip_GameDef_S2C[] {
		let equipUuids = this._heroUuid2EquipsMap.getValue(heroUuid);
		let resultList: Equip_GameDef_S2C[] = [];
		equipUuids?.forEach((uuid) => {
			resultList.push(this.getEquipByUuid(uuid));
		});
		resultList.sort((a, b) => a.code - b.code);
		return resultList;
	}

	public addEquip(equip: Equip_GameDef_S2C, dispatchEvent = true): void {
		let uuid = equip.uuid;
		let oldInfo = this._uuid2EquipMap.getValue(uuid);
		if (oldInfo != undefined) {
			this._uuid2EquipMap.setValue(uuid, equip);
			if (oldInfo.heroUuid != equip.heroUuid) {
				this._delHeroEquipMapInfo(oldInfo.heroUuid, uuid);
			}
		} else {
			this._uuid2EquipMap.add(equip.uuid, equip);
		}
		this._addHeroEquipMapInfo(equip.heroUuid, uuid);

		if (dispatchEvent) {
			this._updateEquipRed();
			this.dispatchEvent(EHeroEquipEventType.EquipListUpdate);
		}
	}

	public addEquipList(equipList: List<Equip_GameDef_S2C>): void {
		if (!equipList?.length) return;

		for (let i = 0; i < equipList.length; i++) {
			this.addEquip(equipList.get(i), false);
		}
		this._updateEquipRed();
		this.dispatchEvent(EHeroEquipEventType.EquipListUpdate);
	}

	public removeEquip(uuid: string): void {
		let oldInfo = this._uuid2EquipMap.getValue(uuid);
		if (oldInfo != undefined) {
			this._uuid2EquipMap.remove(uuid);
			this._delHeroEquipMapInfo(oldInfo.heroUuid, uuid);
			this._updateEquipRed();
			this.dispatchEvent(EHeroEquipEventType.EquipListUpdate);
		}
	}

	private _addHeroEquipMapInfo(heroUuid: string, equipUuid: string): void {
		if (!heroUuid || !equipUuid) return;

		let uuids = this._heroUuid2EquipsMap.getValue(heroUuid);
		if (!uuids) {
			uuids = [];
			this._heroUuid2EquipsMap.add(heroUuid, uuids);
		}
		if (uuids.indexOf(equipUuid) == -1) {
			uuids.push(equipUuid);
		}
	}

	private _delHeroEquipMapInfo(heroUuid: string, equipUuid: string): void {
		if (!heroUuid || !equipUuid) return;

		let uuids = this._heroUuid2EquipsMap.getValue(heroUuid);
		if (uuids) {
			let find = false;
			for (let i = uuids.length - 1; i >= 0; --i) {
				if (equipUuid == uuids[i]) {
					uuids.splice(i, 1);
					find = true;
					break;
				}
			}
			if (!find) {
				this.logWarning("删除英雄装备数据错误，英雄：", heroUuid, "要删除的装备：", equipUuid);
			}
		} else {
			this.logWarning("删除英雄装备数据错误，没有对应英雄的装备记录：", heroUuid);
		}
	}

	private _updateEquipRed(): void {
		NoticeMgr.Ins.updateNotice(NoticeType.Equip_Main);
	}

	private _checkFormationHeroEquipRed(): number {
		let onFormationHeros = HeroModule.Ins.uuidListOnPos;
		let num = 0;
		onFormationHeros.forEach((uuid: string) => {
			if (this.isHeroHaveEquipRed(uuid)) num++;
		});

		return num;
	}

	/**检查对应英雄是否需要装备红点（宠物有可穿戴的时候也给） */
	public isHeroHaveEquipRed(uuid: string): boolean {
		if (this.haveArtifactEquip(uuid)) return true;
		if (this.isArtifactCanUpStar(uuid)) return true;
		if (HeroEquipUtils.isCanOneKeyUpLevel(uuid)) return true;
		if (MagicalModule.Ins.isHeroMagicalHaveRed(uuid)) return true;
		if (FishTankModule.Ins.checkFishTankRpByUuid(uuid)) return true;
		if (HorseModule.Ins.checkHeroEquipHorseHaveRed(uuid)) return true;
		return false;
	}



	public haveArtifactEquip(uuid?: string): boolean {
		if (!HeroArtifactModule.Ins.getHeroArtifact(uuid)) {
			for (let i = 0, len = HeroArtifactModule.Ins.artifactList.length; i < len; i++) {
				let artifactTmp = HeroArtifactModule.Ins.artifactList.get(i);
				if (!artifactTmp.heroUuid) {
					return true;
				}
			}
		}

		return false;
	}

	/**英雄身上穿戴的风物志能不能升星或者精炼 */
	public isArtifactCanUpStar(herouuid?: string): boolean {
		let tmp = HeroArtifactModule.Ins.getHeroArtifact(herouuid);
		let red = HeroArtifactModule.Ins.isArtifactCanUpStar(tmp);
		if (!red) {
			red = HeroArtifactModule.Ins.checkHeroCanBatizeUpLevel(herouuid);
		}
		return red
	}
}
