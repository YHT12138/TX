/**
 * @description: 战斗buff
 * @author: chenxia
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EConditionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAICondition10 } from "./BattleAICondition10";
import { BattleAICondition12 } from "./BattleAICondition12";
import { BattleAICondition17 } from "./BattleAICondition17";
import { BattleAICondition19 } from "./BattleAICondition19";
import { BattleAICondition2 } from "./BattleAICondition2";
import { BattleAICondition21 } from "./BattleAICondition21";
import { BattleAICondition3 } from "./BattleAICondition3";
import { BattleAICondition5 } from "./BattleAICondition5";
import { BattleAICondition56 } from "./BattleAICondition56";
import { BattleAICondition7 } from "./BattleAICondition7";
import { BattleAICondition8 } from "./BattleAICondition8";
import { BattleAICondition9 } from "./BattleAICondition9";
import { IBattleAICondition } from "./IBattleAICondition";

@RefClass
export class BattleAIConditionMgr {
	private static _ins: BattleAIConditionMgr;

	private dict: Dictionary<number, IBattleAICondition>;
	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): BattleAIConditionMgr {
		if (this._ins == null) {
			this._ins = new BattleAIConditionMgr();
			this._ins.init();
		}
		return this._ins;
	}

	private init() {
		this.dict = new Dictionary<number, IBattleAICondition>();
		this.dict.setValue(EConditionType_Battle_Enum.PropEffect, new BattleAICondition2());
		this.dict.setValue(EConditionType_Battle_Enum.RoundNumEach, new BattleAICondition3());
		this.dict.setValue(EConditionType_Battle_Enum.BeginBattle, new BattleAICondition5());
		this.dict.setValue(EConditionType_Battle_Enum.Damage, new BattleAICondition7());
		this.dict.setValue(EConditionType_Battle_Enum.Death, new BattleAICondition8());
		this.dict.setValue(EConditionType_Battle_Enum.NormalSkill, new BattleAICondition9());
		this.dict.setValue(EConditionType_Battle_Enum.AngerSkill, new BattleAICondition10());
		this.dict.setValue(EConditionType_Battle_Enum.HurtResultUpperTotalLife, new BattleAICondition17());
		this.dict.setValue(EConditionType_Battle_Enum.BuffTrigger, new BattleAICondition19());
		this.dict.setValue(EConditionType_Battle_Enum.SignNum, new BattleAICondition21());
		this.dict.setValue(EConditionType_Battle_Enum.NormalOrAction, new BattleAICondition56());
		this.dict.setValue(EConditionType_Battle_Enum.LifeLowerTotalLife, new BattleAICondition12());
	}

	check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		let type = conditions[0];
		let condition = this.dict.getValue(type);
		if (condition) {
			return condition.check(entity, triggerEntity, conditions, world, eventData);
		} else {
			return true;
		}
	}
}
