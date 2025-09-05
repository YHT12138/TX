/**
 * @description: 带角度旋转的执行特效
 * @author: Zeros
 */
import { DirectionType } from "../../types/DirectionType";
import { BulletAimTargetBtNodeVo } from "../../data/action/bullets/BulletAimTargetBtNodeVo";
import { BulletFaceTargetBtType } from "../../types/BulletFaceTargetBtType";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBulletBtNodeParser } from "./BaseBulletBtNodeParser";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { PosUtils } from "../../../utils/PosUtils";
import { BattleCampPosType } from "../../../../module/battle/define/BattleClientDef";

@RefClass
export class BulletAimTargetBtNodeParser extends BaseBulletBtNodeParser<BulletAimTargetBtNodeVo>
{
    //延迟触发计时器
    public doActionOnce(){

        // this.log("结算Res", this._skillVoList);
        this.intHitData();
        if(this._data.IsAoe){
            this.triggerAoeHitEffect();
        }else{
            this.triggerAllHitEffectOneByOne();
        }
        this.playSound();
        this.playShake();
        
        this._duration = this._data.Duration;

    };

    public onUpdate(dt: number){
        if(this._status == BtParserStatusType.Active){
            this._duration -= dt;
            if(this._duration < 0){
                this.onUpdateHit(dt);
            }
        }
    }

    /**
     * @description: 播放受击特效
     */
    protected triggerSingleHitEffect(skillVo: SkillVo)
    {
        if(!skillVo || !skillVo.entityId || skillVo.entityId <= 0 || skillVo.effectId == 0){
            return false;
        }

        if(!BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
            return false;
        }

        let sourcePos =  this.blackboard.getEntityPos(skillVo.sourceId);
        let sourceScale = this.blackboard.getEnitiyScale(skillVo.sourceId);

        let targetPos = this.blackboard.getEntityPos(skillVo.entityId);
        let targetScale = this.blackboard.getEnitiyScale(skillVo.entityId);

        let campPos = this.blackboard.getEntityCampPosType(skillVo.entityId)

        //获取起始位置
        let startPosition = this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Self ? sourcePos : targetPos;
        let sourceDir = startPosition.x < 0 ? DirectionType.Front : DirectionType.Back;
        let sScale = this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Self ? sourceScale : targetScale;

        //获取结束位置
        let endPosition = this._data.BulletEndFaceTargetType == BulletFaceTargetBtType.Self ? sourcePos : targetPos;
        let targetDir = endPosition.x < 0 ? DirectionType.Front : DirectionType.Back;
        let eScale = this._data.BulletEndFaceTargetType == BulletFaceTargetBtType.Self ? sourceScale : targetScale;

        //修正起始偏移
        let sOffset = PosUtils.Ins.impl(this._data.BulletStartOffset);
        sOffset.mulSelf(sScale);
        sOffset.x *= sourceDir;
        startPosition.addSelf(sOffset);
        
        //修正结束偏移
        let eOffset = PosUtils.Ins.impl(this._data.BulletEndOffset);
        eOffset.mulSelf(eScale);
        eOffset.x *= targetDir;
        endPosition = endPosition.addSelf(eOffset);
        //计算角度
        let angle = Math.atan2((endPosition.y - startPosition.y), (endPosition.x - startPosition.x));
        let anglePi = angle * (180/Math.PI);
        let dir = campPos == BattleCampPosType.Right ? DirectionType.Front : DirectionType.Back;
        this.addHitEffect(startPosition, dir, anglePi + this._data.Rotate);

        PosUtils.Ins.recover(startPosition);
        PosUtils.Ins.recover(sOffset);
        PosUtils.Ins.recover(eOffset);
        PosUtils.Ins.recover(endPosition);

        return true;
    }
}