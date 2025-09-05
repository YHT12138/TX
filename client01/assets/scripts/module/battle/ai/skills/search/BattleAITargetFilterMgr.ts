/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EHurtTargetType_Battle_Enum, ETargetType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAITargetFilter0 } from "./BattleAITargetFilter0";
import { BattleAITargetFilter1 } from "./BattleAITargetFilter1";
import { BattleAITargetFilter10 } from "./BattleAITargetFilter10";
import { BattleAITargetFilter11 } from "./BattleAITargetFilter11";
import { BattleAITargetFilter12 } from "./BattleAITargetFilter12";
import { BattleAITargetFilter13 } from "./BattleAITargetFilter13";
import { BattleAITargetFilter2 } from "./BattleAITargetFilter2";
import { BattleAITargetFilter3 } from "./BattleAITargetFilter3";
import { BattleAITargetFilter33 } from "./BattleAITargetFilter33";
import { BattleAITargetFilter5 } from "./BattleAITargetFilter5";
import { IBattleAITargetFilter } from "./IBattleAITargetFilter";

@RefClass
export class BattleAITargetFilterMgr {
	private static _ins: BattleAITargetFilterMgr;

	private dict: Dictionary<number, IBattleAITargetFilter>;
	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): BattleAITargetFilterMgr {
		if (this._ins == null) {
			this._ins = new BattleAITargetFilterMgr();
			this._ins.init();
		}
		return this._ins;
	}

	private init() {
		this.dict = new Dictionary<number, IBattleAITargetFilter>();
		this.dict.setValue(EHurtTargetType_Battle_Enum.Position, new BattleAITargetFilter0());
		this.dict.setValue(EHurtTargetType_Battle_Enum.Random, new BattleAITargetFilter1());
		this.dict.setValue(EHurtTargetType_Battle_Enum.All, new BattleAITargetFilter2());
		this.dict.setValue(EHurtTargetType_Battle_Enum.Front, new BattleAITargetFilter3());
		this.dict.setValue(EHurtTargetType_Battle_Enum.Back, new BattleAITargetFilter5());
		this.dict.setValue(EHurtTargetType_Battle_Enum.MaxRatioLife, new BattleAITargetFilter10());
		this.dict.setValue(EHurtTargetType_Battle_Enum.MinRatioLife, new BattleAITargetFilter11());
		this.dict.setValue(EHurtTargetType_Battle_Enum.MaxAttack, new BattleAITargetFilter12());
		this.dict.setValue(EHurtTargetType_Battle_Enum.MinAttack, new BattleAITargetFilter13());
		this.dict.setValue(EHurtTargetType_Battle_Enum.PSkillEffectorA, new BattleAITargetFilter33());
	}

	getFilter(type: number): IBattleAITargetFilter {
		return this.dict.getValue(type);
	}

	//索敌
	public static getEntitesByTargetType(sourceEntity: BattleAIEntityData, entities: List<BattleAIEntityData>, targetType: number) {
		let ret = new List<BattleAIEntityData>();
		switch (targetType) {
			case ETargetType_Battle_Enum.Self: {
				//自己
				ret.push(sourceEntity);
				break;
			}
			case ETargetType_Battle_Enum.Friend: {
				//友方
				let camp = BattleUtils.GetCampByID(sourceEntity.id);
				for (let i = 0; i < entities.length; i++) {
					let entity = entities[i];
					if (!entity.isDead) {
						let camp1 = BattleUtils.GetCampByID(entity.id);
						if (camp1 == camp) ret.push(entity);
					}
				}
				break;
			}
			case ETargetType_Battle_Enum.Enemy: {
				//敌方
				let camp = BattleUtils.GetCampByID(sourceEntity.id);
				for (let i = 0; i < entities.length; i++) {
					let entity = entities[i];
					if (!entity.isDead) {
						let camp1 = BattleUtils.GetCampByID(entity.id);
						if (camp1 != camp) ret.push(entity);
					}
				}
				break;
			}
		}
		return ret;
	}
}
