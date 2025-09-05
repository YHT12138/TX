/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { ESkillType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAISkillEffect0 } from "./BattleAISkillEffect0";
import { BattleAISkillEffect1 } from "./BattleAISkillEffect1";
import { BattleAISkillEffect19 } from "./BattleAISkillEffect19";
import { BattleAISkillEffect2 } from "./BattleAISkillEffect2";
import { BattleAISkillEffect21 } from "./BattleAISkillEffect21";
import { BattleAISkillEffect4 } from "./BattleAISkillEffect4";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";


@RefClass
export class BattleAISkillEffectParser {

    private static _ins: BattleAISkillEffectParser;

    private dict: Dictionary<number, IBattleAISkillEffect>;
    /**
     * static Instance:BattleMgr
     */
    public static get Ins(): BattleAISkillEffectParser {
        if (this._ins == null) {
            this._ins = new BattleAISkillEffectParser();
            this._ins.init();
        }
        return this._ins;
    }

    private init() {
        this.dict = new Dictionary<number, IBattleAISkillEffect>();
        this.dict.setValue(ESkillType_Battle_Enum.None, new BattleAISkillEffect0());
        this.dict.setValue(ESkillType_Battle_Enum.Damage, new BattleAISkillEffect1());
        this.dict.setValue(ESkillType_Battle_Enum.Cure, new BattleAISkillEffect2());
        this.dict.setValue(ESkillType_Battle_Enum.Normal, new BattleAISkillEffect4());
        this.dict.setValue(ESkillType_Battle_Enum.ChenXia, new BattleAISkillEffect19());
        this.dict.setValue(ESkillType_Battle_Enum.BuffCopyEffect, new BattleAISkillEffect21());
    }

    getHelper(type: number): IBattleAISkillEffect {
        return this.dict.getValue(type);
    }
}