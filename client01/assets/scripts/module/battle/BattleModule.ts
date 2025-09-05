import { BaseModule } from "../../extension/module/BaseModule";
import { List } from "../../extension/basecore/List";
import { BattleModuleEventType } from "./types/BattleModuleEventType";
import { BattleVo } from "./vos/BattleVo";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BattleCacheVo } from "./vos/BattleCacheVo";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SBattleResultP_Battle_S2C, SBattleInfoP_Battle_S2C, EBattleType_Battle_Enum, EBattleSide_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleCustomParamsVo } from "./vos/BattleCustomParamsVo";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { BattleRuntimeData } from "./vos/BattleRuntimeData";
import { BattleModuleConfig } from "./vos/BattleModuleConfig";
import { SkillBTDataLoader } from "../../core/behavior_tree/SkillBTDataLoader";
import { BattleEffectPool } from "../../core/behavior_tree/componets/effect/BattleEffectPool";
import { PosUtils } from "../../core/utils/PosUtils";
import { PlayerModule } from "../player/PlayerModule";

@RefClass
@MVCRegister
export class BattleModule extends BaseModule<BattleModuleEventType> {

	private static _ins: BattleModule;
	public static get Ins(): BattleModule {
		if (!this._ins) {
			this._ins = new BattleModule();
		}
		return this._ins;
	}

	// 记录是否使用自定义结算界面
	private _defaultResultView: Dictionary<EBattleType_Battle_Enum, boolean> = new Dictionary<EBattleType_Battle_Enum, boolean>();

	/**
	 * 设置是否使用自定义结算界面
	 * @param battleType
	 * @param isUseCustomView
	 */
	public setDefaultResultView(battleType: EBattleType_Battle_Enum, isUseCustomView: boolean) {
		if (this._defaultResultView.contains(battleType)) {
			this._defaultResultView.setValue(battleType, isUseCustomView);
		} else {
			this._defaultResultView.add(battleType, isUseCustomView);
		}
	}

	/**
	 * 检测是否使用自定义结算界面
	 * @param battleType
	 * @returns
	 */
	public checkIsUseCustomResultViewByBattleType(battleType: EBattleType_Battle_Enum) {
		return this._defaultResultView.getValue(battleType);
	}

	////////////////////////////////////////////战报////////////////////////////////////////////////////

	//战报缓存
	private _battleQueue: List<BattleVo> = new List<BattleVo>();

	//外部
	public addNewBattle(s2c: SBattleResultP_Battle_S2C) {
		this.log("接收战报:addNewBattle", s2c);
		let battle = new BattleVo(s2c);
		//观察者ID
		battle.watchPlayerID = PlayerModule.Ins.playerInfo?.playerId || 0;

		this._battleQueue.push(battle);
		this.dispatchEvent(BattleModuleEventType.ReceiveNewBattle, battle.uuid);
	}

	public addBattleRes(s2c: SBattleInfoP_Battle_S2C) {
		this.log("接收战报:addBattleRes", s2c);
		for (let i = 0; i < this._battleQueue.length; i++) {
			let battle = this._battleQueue.get(i);
			if (s2c.battleInfo && battle.uuid == s2c.battleInfo?.uuid) {
				battle.mergeRound(s2c.battleInfo?.rounds);
				this.dispatchEvent(BattleModuleEventType.ReciveRepoetRes, battle.uuid);
				break;
			}
		}
	}

	public getBattleByUUID(uuid: string): BattleVo | undefined {
		for (let i = 0; i < this._battleQueue.length; i++) {
			let battle = this._battleQueue.get(i);
			if (battle.uuid == uuid) {
				return battle;
			}
		}
	}

	public removeBattle(uuid: string) {
		let battleInfo: BattleVo = null;
		for (let i = 0; i < this._battleQueue.length; i++) {
			let battle = this._battleQueue.get(i);
			if (battle.uuid == uuid) {
				battleInfo = this._battleQueue.removeAt(i);
				break;
			}
		}
		if (battleInfo && battleInfo.clientKey) {
			if (this._customParams.contains(battleInfo.clientKey)) {
				this._customParams.remove(battleInfo.clientKey);
			}
		}
		if(battleInfo){
			this.dispatchEvent(BattleModuleEventType.BattleDataRemoved, battleInfo);
		}
	}

	////////////////////////////////////////////战斗业务参数////////////////////////////////////////////////////

	//业务数据
	private _customParams: Dictionary<number, BattleCustomParamsVo> = new Dictionary<number, BattleCustomParamsVo>();
	private _customUUID: number = 0;
	public cacheCustomParams(params: BattleCustomParamsVo) {
		if (!params) {
			return;
		}
		this._customUUID++;
		this._customParams.setValue(this._customUUID, params);
		return this._customUUID;
	}

	public getCustomParamsByBattleUUID(uuid: string) {
		let battleVO = this.getBattleByUUID(uuid);
		if (battleVO && battleVO.clientKey) {
			return this._customParams.getValue(battleVO.clientKey);
		}
	}

	////////////////////////////////////////////战斗运行时界面////////////////////////////////////////////////////

	//运行时数据
	private _runtimes: Dictionary<EBattleType_Battle_Enum, BattleRuntimeData> = new Dictionary<EBattleType_Battle_Enum, BattleRuntimeData>();
	public getRuntime(battleType: EBattleType_Battle_Enum): BattleRuntimeData {
		return this._runtimes.getValue(battleType);
	}
	public setRuntime(battleType: EBattleType_Battle_Enum, runtime: BattleRuntimeData) {
		this._runtimes.overlay(battleType, runtime);
	}

	public clearReuntimes() {
		for (let i = 0; i < this._runtimes.length; i++) {
			let r = this._runtimes.getValueByIndex(i);
			r.destory();
		}
		this._runtimes.clear();
	}

	////////////////////////////////////////////战斗配置////////////////////////////////////////////////////
	//运行时数据
	private _configs: Dictionary<EBattleType_Battle_Enum, BattleModuleConfig> = new Dictionary<EBattleType_Battle_Enum, BattleModuleConfig>();
	public getConfig(battleType: EBattleType_Battle_Enum): BattleModuleConfig {
		return this._configs.getValue(battleType);
	}
	public setConfig(battleType: EBattleType_Battle_Enum, runtime: BattleModuleConfig) {
		this._configs.overlay(battleType, runtime);
	}
	public removeConfig(battleType: EBattleType_Battle_Enum) {
		this._configs.remove(battleType);
	}
	public clearConfigs() {
		this._configs.clear();
	}

	////////////////////////////////////////////战斗结算界面////////////////////////////////////////////////////

	// chenxia 注销，目前不会有多场战斗同时弹出结果
	// private _cacheResultUUID: List<string> = new List<string>();
	// public cacheShowResult(uuid: string) {
	// 	this._cacheResultUUID.add(uuid);
	// }

	// public peekFormResultCache(): string {
	// 	return this._cacheResultUUID[0];
	// }

	// public removeFormResultCache(uuid: string) {
	// 	this._cacheResultUUID.remove(uuid);
	// }
	// public clearCache() {
	// 	this._cacheResultUUID.clear();
	// }

	////////////////////////////////////////////////////////////////////////////////////////////////////////

	onLoad(){
		this.loadCacheData();
	}

	onUpdateData(): void {}
	
	onEnterGame() {
		// if(SDKMgr.Ins.getPerformConfig(PerformType.BattleLabFunction, 1) == 0){
        //     BehaviorTreeUtils.testFun = false;
        // }
	};

	onExitGame() {
		this.clearReuntimes();
		// this.clearCache();
		this.clearConfigs();
		SkillBTDataLoader.Ins.clear();
		BattleEffectPool.Ins.clear();
		PosUtils.Ins.clear();
		this._customParams.clear();
		this._battleQueue.clear();
		this.clearCacheData();
	}

	////////////////////////////////////////////持久化数据////////////////////////////////////////////////////
	//数据缓存
	private _cache!: BattleCacheVo;
	public get cacheVo(): BattleCacheVo {
		return this._cache;
	}

	/**
	 * @description: 加载持久化数据
	 */
	public loadCacheData() {
		let mVo = UserCacheMgr.Ins.getData<BattleCacheVo>("BattleCacheVo");
		if (mVo == undefined) {
			this._cache = new BattleCacheVo();
		} else {
			this._cache = mVo;
		}
	}

	/**
	 * @description: 保存持久化数据
	 */
	public saveCacheData() {
		UserCacheMgr.Ins.saveData("BattleCacheVo", this._cache);
	}
}
