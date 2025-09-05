/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleExpressionDying0 } from "./BattleExpressionDying0";
import { BattleExpressionDying1 } from "./BattleExpressionDying1";
import { BattleExpressionDying2 } from "./BattleExpressionDying2";
import { BattleExpressionDying3 } from "./BattleExpressionDying3";
import { BattleExpressionDying4 } from "./BattleExpressionDying4";
import { BattleExpressionDyingType } from "./BattleExpressionDyingType";
import { IBattleExpressionDying } from "./IBattleExpressionDying";


@RefClass
export class BattleExpressionDyingMgr {

    private static _ins: BattleExpressionDyingMgr;

    private dict: Dictionary<number, any>;
    /**
     * static Instance:BattleMgr
     */
    public static get Ins(): BattleExpressionDyingMgr {
        if (this._ins == null) {
            this._ins = new BattleExpressionDyingMgr();
            this._ins.init();
        }
        return this._ins;
    }

    private init() {
        this.dict = new Dictionary<number, IBattleExpressionDying>();
        this.dict.setValue(BattleExpressionDyingType.Normal, BattleExpressionDying0);
        this.dict.setValue(BattleExpressionDyingType.FlyExit, BattleExpressionDying1);
        this.dict.setValue(BattleExpressionDyingType.Crystal, BattleExpressionDying2);
        this.dict.setValue(BattleExpressionDyingType.CrystalTower, BattleExpressionDying3);
        this.dict.setValue(BattleExpressionDyingType.CanyonTower, BattleExpressionDying4);
    }

    getExpress(type: number): IBattleExpressionDying {
        let clr = this.dict.getValue(type);
        return new clr();
    }
}