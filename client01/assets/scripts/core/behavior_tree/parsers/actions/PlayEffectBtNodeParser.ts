/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-23 13:35:29
 * @LastEditors: yf
 * @LastEditTime: 2022-11-08 14:15:54
 */
/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleCampPosType } from "../../../../module/battle/define/BattleClientDef";
import { BattlePathUtils } from "../../../../module/battle/utils/BattlePathUtils";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { PosUtils } from "../../../utils/PosUtils";
import { BattleEffectPool } from "../../componets/effect/BattleEffectPool";
import { PlayEffectBtNodeVo } from "../../data/action/PlayEffectBtNodeVo";
import { DirectionType } from "../../types/DirectionType";
import { EffectPositionBtType } from "../../types/EffectPositionBtType";
import { EffectActionBtNodeParser } from "./EffectActionBtNodeParser";

@RefClass
export class PlayEffectBtNodeParser extends EffectActionBtNodeParser<PlayEffectBtNodeVo>
{
    public doActionOnce(){
        this.playEffect();
    };

    private playEffect()
    {
        if(this._skillVoList.length > 0 && this.blackboard && this._data.EffectPath && this._data.EffectPath != ""){
            let skillVo = this._skillVoList.get(0)
            if(!skillVo.sourceId) return ;
            
            let campPos = this.blackboard.getEntityCampPosType(skillVo.sourceId);
            //反转系数
            let dir = campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
            let targetScale = 1;
            //起始位置
            let pos = BehaviorTreeUtils.effectPositionSelecter(this.blackboard, this._skillVoList, this._data.PositionType);

            if(this._data.PositionType == EffectPositionBtType.Self)
            {
                targetScale = this.blackboard.getEnitiyScale(skillVo.sourceId)
            }
            let offset = PosUtils.Ins.impl(this._data.EffectOffset);
            offset = offset.mulSelf(targetScale);
            offset.x *= dir;

            console.log("EffectPath--",this._data.EffectPath);//查看特效路径 ，  需要判断是主角的特效，，在这需要根据是否携带载具以及载具类型 换战鼓特效 HoseModel
            let path = BattlePathUtils.getSkillEffectPath(this._data.EffectPath);
            let effect = BattleEffectPool.Ins.get(path);
            effect.pathWillLoad = path;
            effect.isLoop = false;
            effect.animationName = this._data.EffectName;
            effect.position = pos.addSelf(offset);
            effect.angle = this._data.Rotate;
            effect.scale = new cc.Vec3(this._data.Scale * targetScale, this._data.Scale * targetScale, this._data.Scale * targetScale);
            effect.configSpeedRate = this._data.SpeedRate;
            effect.flipX = this._data.FlipX
            effect.flipY = this._data.FlipY;
            effect.direction = dir;
            effect.layer = this._data.EffectLayerType;
            this.addEffect(effect);

            PosUtils.Ins.recover(pos);
            PosUtils.Ins.recover(offset);
        }
    }
}