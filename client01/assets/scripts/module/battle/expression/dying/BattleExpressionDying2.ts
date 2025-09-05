/**
 * @description: 死亡表现
 * @author: chenxia
 */
 import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { SkillEffect } from "../../../../core/behavior_tree/componets/effect/effects/SkillEffect";
import { DirectionType } from "../../../../core/behavior_tree/types/DirectionType";
import { EffectLayerBtType } from "../../../../core/behavior_tree/types/EffectLayerBtType";
import { PosUtils } from "../../../../core/utils/PosUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
 import { RefClass } from "../../../../extension/basecore/RefDecorator";
 import { Fsm } from "../../../../extension/fsm/Fsm";
 import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BattleCampPosType } from "../../define/BattleClientDef";
import { BattlePathUtils } from "../../utils/BattlePathUtils";
import { BattleUtils } from "../../utils/BattleUtils";
 import { BaseBattleExpressionDying } from "./BaseBattleExpressionDying";
  
  
 @RefClass 
 export class BattleExpressionDying2  extends BaseBattleExpressionDying {
 
    private target: BattleEntityModel;
    private cd = 0.5;
    //通用表现
    initAndPlay(target: BattleEntityModel , effectMgr: EffectManager): void {
        super.initAndPlay(target, effectMgr);

        this.target = target;
        target._buffMgr.clear();
        target.getComponent(Fsm).tigger("die");
        if(this.target.getUIInfo()){
            this.target.getUIInfo().playDieAnimation();
        }
        this.cd = 0.5;
        this.play();
         
     }
 
    update(dt: number): void {
        if(this.cd >= 0 && !this.isCompleted){
            this.cd -= dt * this.timeScale;
            if(this.cd <= 0){
                this.target.node.opacity = 0;
                let data = this.target._data;
                let campPos = data.campPosType;
                let dir = campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
                let position = PosUtils.Ins.impl(data.initPos);
                position.y += 60
                this.isCompleted = true;
                this.addEffect(BattlePathUtils.getSkillEffectPath("ui_shuijing"), "ui_shuijing",position,data.scale, dir,EffectLayerBtType.Top);
                PosUtils.Ins.recover(position);
            }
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