import { ConstLO } from "../../config/ConstLO";
import { SummonerUpGradeLO } from "../../config/SummonerUpGradeLO";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroAltarInfo_HeroAltar_S2C } from "../../proxy/proto/HeroAltarProto";
import { HeroAltarProxy } from "../../proxy/proxy/HeroAltarProxy";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { HeroEquipModule } from "../heroEquip/HeroEquipModule";
import { EHeroAltarEventType } from "./types/EHeroAltarEventType";


interface HeroAltarInfo {

	// 祭坛共鸣的英雄等级
	level?: number;

	// 祭坛共鸣槽的最大容量
	resonanceListMax?: number;

	//祭坛共鸣的装备等级
	equipLevel?: number;

	//祭坛1阶段等级最高的英雄的list【uuid】
	resonanceHeroList?: string[];

	//祭坛共鸣槽【uuid】
	resonanceList?: string[];

	//祭坛2阶段等级上限
	levelMax?: number;

}

@RefClass
@MVCRegister
export class HeroAltarModule extends BaseModule<EHeroAltarEventType> {

	private static _instance: HeroAltarModule;
	public static get Ins(): HeroAltarModule {
		if (!this._instance) {
			this._instance = new HeroAltarModule();
		}
		return this._instance;
	}


	public info: HeroAltarInfo = {
		level: 0,
		equipLevel: 0,
		resonanceListMax: 0,
		resonanceHeroList: [],
		resonanceList: [],
		levelMax: 0,
	}

	private _InitialMaxLevel = -1
	get InitialMaxLevel() {
		if (this._InitialMaxLevel < 0) {
			this._InitialMaxLevel = JSON.parse(ConstLO.get(`InitialMaxLevel`).constValue)
		}
		return this._InitialMaxLevel
	}

	public updateAltartInfo(info: HeroAltarInfo_HeroAltar_S2C) {
		this.info.level = info.level || 0
		this.info.resonanceListMax = info.resonanceListMax || 0
		this.info.equipLevel = info.equipLevel || 0

		this.info.resonanceHeroList = JSON.parse(info.resonanceHeroList || "")
		if (!this.info.resonanceHeroList.length) this.info.resonanceHeroList = []

		let temp = JSON.parse(info.resonanceList || "")
		this._updateResonanceList(temp)


		if (info.levelMax) {
			this.info.levelMax = info.levelMax + this.InitialMaxLevel
		} else {
			this.info.levelMax = this.InitialMaxLevel
		}

		let maxUpLevel = SummonerUpGradeLO.store.length - 1
		this.info.levelMax = Math.min(this.info.levelMax, maxUpLevel)

		this.dispatchEvent(EHeroAltarEventType.InfoUpdate)
	}


	private _updateResonanceList(resonanceMap: any) {
		this.info.resonanceList = []
		for (let i = 0; i < this.info.resonanceListMax; i++) {
			this.info.resonanceList.push("")
		}
		for (let i in resonanceMap) {
			let item = resonanceMap[i]
			let index = item[0] - 1
			let uuid = item[1]
			this.info.resonanceList[index] = uuid
		}
	}

	public updateResonanceListMax(resonanceListMax: number) {
		this.info.resonanceListMax = resonanceListMax || 0
		this.dispatchEvent(EHeroAltarEventType.InfoUpdate)
	}
	public updateResonanceList(resonanceList: string) {
		let temp = JSON.parse(resonanceList || "")
		this._updateResonanceList(temp)
		this.dispatchEvent(EHeroAltarEventType.InfoUpdate)
	}


	onLoad(): void { }

	onEnterGame(): void {
		this.info.levelMax = this.InitialMaxLevel

		UnlockMgr.Ins.addRelateModule(MODULE_Common_Enum.HeroAltar, this._onUnlockChange, this)
	}

	onExitGame(): void {
		this.info = {
			level: 0,
			resonanceListMax: 0,
			resonanceHeroList: [],
			resonanceList: [],
			levelMax: 0
		}
		this.info.levelMax = this.InitialMaxLevel

		UnlockMgr.Ins.removeRelateModule(MODULE_Common_Enum.HeroAltar)
	}

	onUpdateData(): void {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
			HeroAltarProxy.Ins.getHeroAltarInfoRequest()
		}
	}

	private _onUnlockChange() {
		if (this.info.resonanceList.length == 0 && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
			HeroAltarProxy.Ins.getHeroAltarInfoRequest()
		}
	}


	isTheFiveMaxLevelHero(uuid: string) {
		return this.info.resonanceHeroList.indexOf(uuid) >= 0
	}

	isAltarHero(uuid: string) {
		return this.info.resonanceList.indexOf(uuid) >= 0
	}

	isAltarEquip(uuid: string) {
		let vo = HeroEquipModule.Ins.getEquipByUuid(uuid)
		if (vo) {
			return vo.isAltar
		}
		return false
	}
}
