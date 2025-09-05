/**
 * @description: 死亡表现
 * @author: chenxia
 */

import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { DirectionType } from "../../../../core/behavior_tree/types/DirectionType";
import { EffectLayerBtType } from "../../../../core/behavior_tree/types/EffectLayerBtType";
import { PosUtils } from "../../../../core/utils/PosUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { Fsm } from "../../../../extension/fsm/Fsm";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BattleCampPosType } from "../../define/BattleClientDef";
import { BattlePathUtils } from "../../utils/BattlePathUtils";
import { BattleUtils } from "../../utils/BattleUtils";
import { BaseBattleExpressionDying } from "./BaseBattleExpressionDying";


@RefClass 
export class BattleExpressionDying4  extends BaseBattleExpressionDying {


    private _passTime: number = 1.3;
    private target: BattleEntityModel;
    //通用表现
    initAndPlay(target: BattleEntityModel , effectMgr: EffectManager): void {
        super.initAndPlay(target, effectMgr);
        this.target = target;
        target.getComponent(Fsm).tigger("die");
        target._buffMgr.clear();
        let data = this.target._data;
        let campPos = data.campPosType;
        let dir = campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
        let position = PosUtils.Ins.impl(data.initPos);
        let name =  data.model
        this._passTime = 1 / this.timeScale;

        this.addEffect(BattlePathUtils.getSkillEffectPath("common_sjt_tx"), name, position, 0.8 * data.scale, dir,EffectLayerBtType.Top);

        this.play();
        PosUtils.Ins.recover(position);
    }

    update(dt: number): void {
        this._passTime -= dt;
        if(this._passTime < 0){
            this.target.node.opacity = 0;
            this.isCompleted = true;
        }
    }

    reset(): void {
        this.target = undefined;
        super.reset();
    }

    clear(): void {
        this.target = undefined;
        super.clear();
    }
}