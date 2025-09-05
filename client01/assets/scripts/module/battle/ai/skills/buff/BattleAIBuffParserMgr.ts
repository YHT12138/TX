/**
 * @description: 战斗buff
 * @author: chenxia
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EBuffType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuff1 } from "./BattleAIBuff1";
import { BattleAIBuff10 } from "./BattleAIBuff10";
import { BattleAIBuff1000 } from "./BattleAIBuff1000";
import { BattleAIBuff14 } from "./BattleAIBuff14";
import { BattleAIBuff149 } from "./BattleAIBuff149";
import { BattleAIBuff151 } from "./BattleAIBuff151";
import { BattleAIBuff152 } from "./BattleAIBuff152";
import { BattleAIBuff155 } from "./BattleAIBuff155";
import { BattleAIBuff156 } from "./BattleAIBuff156";
import { BattleAIBuff157 } from "./BattleAIBuff157";
import { BattleAIBuff172 } from "./BattleAIBuff172";
import { BattleAIBuff174 } from "./BattleAIBuff174";
import { BattleAIBuff179 } from "./BattleAIBuff179";
import { BattleAIBuff18 } from "./BattleAIBuff18";
import { BattleAIBuff2000 } from "./BattleAIBuff2000";
import { BattleAIBuff25 } from "./BattleAIBuff25";
import { BattleAIBuff3 } from "./BattleAIBuff3";
import { BattleAIBuff30 } from "./BattleAIBuff30";
import { BattleAIBuff34 } from "./BattleAIBuff34";
import { BattleAIBuff37 } from "./BattleAIBuff37";
import { BattleAIBuff43 } from "./BattleAIBuff43";
import { BattleAIBuff45 } from "./BattleAIBuff45";
import { BattleAIBuff48 } from "./BattleAIBuff48";
import { BattleAIBuff6 } from "./BattleAIBuff6";
import { BattleAIBuff61 } from "./BattleAIBuff61";
import { BattleAIBuff62 } from "./BattleAIBuff62";
import { BattleAIBuff65 } from "./BattleAIBuff65";
import { BattleAIBuff7 } from "./BattleAIBuff7";
import { BattleAIBuff8 } from "./BattleAIBuff8";
import { BattleAIBuff9 } from "./BattleAIBuff9";
import { IBattleAIBuffParser } from "./IBattleAIBuffParser";

@RefClass
export class BattleAIBuffParserMgr {

    private static _ins: BattleAIBuffParserMgr;

    private dict: Dictionary<number, IBattleAIBuffParser>;
    /**
     * static Instance:BattleMgr
     */
    public static get Ins(): BattleAIBuffParserMgr {
        if (this._ins == null) {
            this._ins = new BattleAIBuffParserMgr();
            this._ins.init();
        }
        return this._ins;
    }

    private init() {
        this.dict = new Dictionary<number, IBattleAIBuffParser>();
        this.dict.setValue(EBuffType_Battle_Enum.Benumb, new BattleAIBuff1());
        this.dict.setValue(EBuffType_Battle_Enum.Silence, new BattleAIBuff3());
        this.dict.setValue(EBuffType_Battle_Enum.Firing, new BattleAIBuff6());
        this.dict.setValue(EBuffType_Battle_Enum.SockBlood, new BattleAIBuff7());
        this.dict.setValue(EBuffType_Battle_Enum.Posioned, new BattleAIBuff8());
        this.dict.setValue(EBuffType_Battle_Enum.AppointedDisperse, new BattleAIBuff9());
        this.dict.setValue(EBuffType_Battle_Enum.Frozen, new BattleAIBuff10());
        this.dict.setValue(EBuffType_Battle_Enum.SkillChange, new BattleAIBuff14());
        this.dict.setValue(EBuffType_Battle_Enum.Immune, new BattleAIBuff18());
        this.dict.setValue(EBuffType_Battle_Enum.ActionChange, new BattleAIBuff25());
        this.dict.setValue(EBuffType_Battle_Enum.FreeHurt, new BattleAIBuff30());
        this.dict.setValue(EBuffType_Battle_Enum.DeathSign, new BattleAIBuff34());
        this.dict.setValue(EBuffType_Battle_Enum.NormalFree, new BattleAIBuff37());
        this.dict.setValue(EBuffType_Battle_Enum.FireEle, new BattleAIBuff43());
        this.dict.setValue(EBuffType_Battle_Enum.ThunderEle, new BattleAIBuff45());
        this.dict.setValue(EBuffType_Battle_Enum.ConditionAttrAdd, new BattleAIBuff48());
        this.dict.setValue(EBuffType_Battle_Enum.Detonate, new BattleAIBuff61());
        this.dict.setValue(EBuffType_Battle_Enum.Shield4, new BattleAIBuff62());
        this.dict.setValue(EBuffType_Battle_Enum.Shield5, new BattleAIBuff65());
        this.dict.setValue(EBuffType_Battle_Enum.RealHurtCrit, new BattleAIBuff151());
        this.dict.setValue(EBuffType_Battle_Enum.Shield8, new BattleAIBuff152());
        this.dict.setValue(EBuffType_Battle_Enum.NormalTargetPlus, new BattleAIBuff149());

        this.dict.setValue(EBuffType_Battle_Enum.FlowerSign, new BattleAIBuff155());
        this.dict.setValue(EBuffType_Battle_Enum.DarkSign, new BattleAIBuff156());
        this.dict.setValue(EBuffType_Battle_Enum.HuShenFu, new BattleAIBuff157());
        this.dict.setValue(EBuffType_Battle_Enum.FlyingFeathers, new BattleAIBuff172());
        this.dict.setValue(EBuffType_Battle_Enum.MagicalCircle, new BattleAIBuff174());
        this.dict.setValue(EBuffType_Battle_Enum.Protect2, new BattleAIBuff179());

        this.dict.setValue(1000, new BattleAIBuff1000());
        this.dict.setValue(2000, new BattleAIBuff2000());
    }

    getBufferHelper(type: number): IBattleAIBuffParser {
        //特殊处理
        if (type > 1000 && type < 2000) {
            //增益
            return this.dict.getValue(1000);
        } else if (type > 2000 && type < 3000) {
            //减益
            return this.dict.getValue(2000);
        } else {
            return this.dict.getValue(type);
        }
    }

}