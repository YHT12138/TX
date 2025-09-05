/**
 * @description: 战斗buff特殊表现
 * @author: chenxia
 */

import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EBuffType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleExpressionBuff103 } from "./BattleExpressionBuff103";
import { BattleExpressionBuff54 } from "./BattleExpressionBuff54";
import { IBattleExpressionBuff } from "./IBattleExpressionBuff";


@RefClass
export class BattleExpressionBuffMgr {

    private static _ins: BattleExpressionBuffMgr;

    private dict: Dictionary<number, any>;
    /**
     * static Instance:BattleMgr
     */
    public static get Ins(): BattleExpressionBuffMgr {
        if (this._ins == null) {
            this._ins = new BattleExpressionBuffMgr();
            this._ins.init();
        }
        return this._ins;
    }

    private init() {
        this.dict = new Dictionary<number, IBattleExpressionBuff>();
        this.dict.setValue(EBuffType_Battle_Enum.Stealth, BattleExpressionBuff54);
        // this.dict.setValue(EBuffType_Battle_Enum.EnterDelay, BattleExpressionBuff103);
    }

    containsExpress(type: EBuffType_Battle_Enum) : boolean{
        return this.dict.contains(type);
    }

    getExpress(type: EBuffType_Battle_Enum): IBattleExpressionBuff {
        let clr = this.dict.getValue(type);
        return new clr();
    }
}