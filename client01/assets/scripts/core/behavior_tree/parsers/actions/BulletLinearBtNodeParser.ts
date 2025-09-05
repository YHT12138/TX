
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { BattlePathUtils } from "../../../../module/battle/utils/BattlePathUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { PosUtils } from "../../../utils/PosUtils";
import { SkillVo } from "../../BehaviorGloableDef";
import { BattleEffectPool } from "../../componets/effect/BattleEffectPool";
import { BaseMotion } from "../../componets/motion/base/BaseMotion";
import { BezierMotion } from "../../componets/motion/motions/BezierMotion";
import { UniformlinearMotion } from "../../componets/motion/motions/UniformlinearMotion";
import { MotionEventTypes } from "../../componets/motion/types/MotionEventTypes";
import { BulletLinearBtNodeVo } from "../../data/action/bullets/BulletLinearBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { BulletFaceTargetBtType } from "../../types/BulletFaceTargetBtType";
import { DirectionType } from "../../types/DirectionType";
import { MoveToBtType } from "../../types/MoveToBtType";
import { BaseBulletBtNodeParser } from "./BaseBulletBtNodeParser";

class BulletData {
    public effectID: number = 0;
    public skillVoIdx : number = 0;
    public isMoveDone: boolean = false; 
    public isDone : boolean = false;
    public delayTime: number = 0;
    public tiggerCount: number = 1;
}

@RefClass
export class BulletLinearBtNodeParser extends BaseBulletBtNodeParser<BulletLinearBtNodeVo>
{
    //特效数据
    private _effectData:Dictionary<number, BulletData> = new Dictionary<number, BulletData>();
    //运动数据
    private _motionData:Dictionary<number, BaseMotion> = new Dictionary<number, BaseMotion>();

    //子弹执行前结算
    private _beforeHitSkillVo: List<SkillVo> = new List<SkillVo>();
    private _afterHitSkillVo: List<SkillVo> = new List<SkillVo>();

    private _emptyFrame = true; //控制子弹下一帧才移动一格

    public doActionOnce(){
        // this.log("结算Res", this._skillVoList);
        this._beforeHitSkillVo.clear();
        this._afterHitSkillVo.clear();
        if(this._data.IsAoe){
            this.playAOEBulletEffect()
        }else{
            this.playBulletEffect()
        }
        this.doBefortHitRes();
        //执行子弹前的结算逻辑
        if(this._effectData.length > 0){
            this.playBulletSound()
        }
        this._emptyFrame = true;
    };

    
    /**
     * @description: 子弹播放前的结算
     */
    private doBefortHitRes(){
        for(let i = 0;i < this._beforeHitSkillVo.length; i ++){
            let skillVo = this._beforeHitSkillVo.get(i);
            this.blackboard?.executeRes(skillVo);
        }
        this._beforeHitSkillVo.clear();
    }

    /**
     * @description: 子弹播放过后的结算
     */
     private doAfterHitRes(){
        for(let i = 0;i < this._afterHitSkillVo.length; i ++){
            let skillVo = this._afterHitSkillVo.get(i);
            // this.log("结算", skillVo.skillId);
            this.blackboard?.executeRes(skillVo);
        }
        this._afterHitSkillVo.clear();
    }

    /**
     * @description: 播放特效
     */
    private playBulletEffect()
    {
        let delayTime =  this._data.IsTriggerAffect ? this._data.DelayTriggerTime: 0;

        let isBeforeHit = true;

        for (let i = 0; i < this._skillVoList.length; i++) {
            const skillVo = this._skillVoList.get(i);
            if(BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                if(skillVo.effectId == 0){
                    if(isBeforeHit){
                        this._beforeHitSkillVo.push(skillVo);
                    }else{
                        this._afterHitSkillVo.push(skillVo);
                    }
                    continue;
                }

                if(skillVo.sourceId  && skillVo.sourceId  > 0 && skillVo.entityId && skillVo.entityId > 0 &&  this._data.BulletEffectPath != null && this._data.BulletEffectPath != "" && this.blackboard ){ 
                    isBeforeHit =  false;
                    let sPos = this.blackboard.getEntityPos(skillVo.sourceId);
                    // if(skillVo.cmdVo){
                    //     sPos = skillVo.cmdVo.touchPos;
                    // }
                    let sScale = this.blackboard.getEnitiyScale(skillVo.sourceId);

                    let ePos = this.blackboard.getEntityPos(skillVo.entityId);
                    let eScale = this.blackboard.getEnitiyScale(skillVo.entityId);

                    //获取起始位置
                    let startPosition = this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Self ? sPos : ePos;
                    let sDir = startPosition.x < 0 ? DirectionType.Front : DirectionType.Back;
                    let ss = this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Self ? sScale : eScale;

                    //获取结束位置
                    let endPosition = this._data.BulletEndFaceTargetType == BulletFaceTargetBtType.Self ? sPos : ePos;
                    let eDir = endPosition.x < 0 ? DirectionType.Front : DirectionType.Back;
                    let es = this._data.BulletEndFaceTargetType == BulletFaceTargetBtType.Self ? sScale : eScale;
                    
                    
                    //修正起始偏移
                    let startOffset = PosUtils.Ins.impl(this._data.BulletStartOffset).mulSelf(ss);
                    startOffset.x *= sDir;
                    startPosition.addSelf(startOffset);
     
                    //修正结束偏移
                    // if (this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Target){
                    this._data.BulletEndOffset = cc.v3(this._data.BulletEndOffset.x,20,this._data.BulletEndOffset.z)//修改特效偏移初始位置  子弹攻击 远程
                    // }
                    console.log("pos - 远",this._data.BulletEndOffset)
                    let endOffset = PosUtils.Ins.impl(this._data.BulletEndOffset).mulSelf(es);
                    endOffset.x *= eDir;
                    endPosition.addSelf(endOffset)

                    this._createBullEffect(i, startPosition, endPosition);
                    PosUtils.Ins.recover(startOffset);
                    PosUtils.Ins.recover(startPosition);
                    PosUtils.Ins.recover(endOffset);
                    PosUtils.Ins.recover(endPosition);
                }else{
                    //
                    if(skillVo.sourceId  && skillVo.sourceId  > 0 && skillVo.entityId && skillVo.entityId > 0 && this.blackboard ){
                        this._afterHitSkillVo.push(skillVo);
                    }
                }
            }
        }
    }

    /**
     * @description: 播放AOE特效
     */
    private playAOEBulletEffect()
    {
        let delayTime =  this._data.IsTriggerAffect ? this._data.DelayTriggerTime: 0;

        let isBeforeHit = true;

        let sourceId = 0
        for (let i = 0; i < this._skillVoList.length; i++) {
            const skillVo = this._skillVoList.get(i);
            if(BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                if(skillVo.effectId == 0){
                    if(isBeforeHit){
                        this._beforeHitSkillVo.push(skillVo);
                    }else{
                        this._afterHitSkillVo.push(skillVo);
                    }
                    continue;
                }

                if(skillVo.sourceId  && skillVo.sourceId  > 0 && skillVo.entityId && skillVo.entityId > 0 &&  this._data.BulletEffectPath != null && this._data.BulletEffectPath != "" && this.blackboard ){ 
                    isBeforeHit =  false;
                    sourceId = skillVo.sourceId;
                }
            }
        }

        if(sourceId>0){
            //触发AOE特效就一个
            let sPos = this.blackboard.getEntityPos(sourceId);
            let ePos = BehaviorTreeUtils.movePositionSelecter(this.blackboard, this._skillVoList, MoveToBtType.EnemyField);

            //获取起始位置
            let startPosition = this._data.BulletStartFaceTargetType == BulletFaceTargetBtType.Self ? sPos : ePos;
            let sDir = startPosition.x < 0 ? DirectionType.Front : DirectionType.Back;

            //获取结束位置
            let endPosition = this._data.BulletEndFaceTargetType == BulletFaceTargetBtType.Self ? sPos : ePos;
            let eDir = endPosition.x < 0 ? DirectionType.Front : DirectionType.Back;
            
            //修正起始偏移
            startPosition.addSelf(this._data.BulletStartOffset);
            startPosition.x *= sDir;

            //修正结束偏移
            endPosition.addSelf(this._data.BulletEndOffset);
            endPosition.x *= eDir;

            this._createBullEffect(0,startPosition, endPosition);

            PosUtils.Ins.recover(startPosition);
            PosUtils.Ins.recover(endPosition);

        }
    }


    private _createBullEffect(skillVoIdx: number, startPosition : cc.Vec3, endPosition : cc.Vec3){
        
        let delayTime =  this._data.IsTriggerAffect ? this._data.DelayTriggerTime: 0;
        
        let path = BattlePathUtils.getSkillEffectPath(this._data.BulletEffectPath);
        let effect = BattleEffectPool.Ins.get(path);
        effect.isRandomAnimation = this._data.IsRandomAnimation;
        effect.animationName = this._data.BulletEffectName;
        effect.pathWillLoad = path;
        effect.isLoop = true;
        // console.log("addEffect  ---  ",effect)
        // console.log("addEffect path ---  ",path)
        this.addEffect(effect);
        effect.layer = this._data.BulletEffectLayerType;
        // //侦听播放结束
        // effect.addListener(SimpleEventType.Complete, this.bulletFlyCompleteHandler, this);
        effect.scale =  new cc.Vec3(this._data.BulletEffectScale,this._data.BulletEffectScale,this._data.BulletEffectScale);
        effect.configSpeedRate = this._data.BulletSpeedRate;

        let effData = new BulletData();
        effData.effectID = effect.id;
        effData.delayTime = delayTime;
        effData.skillVoIdx = skillVoIdx;
        effData.tiggerCount = 1;
        
        if(this._data.IsTriggerMulti){
            effData.tiggerCount= this._data.TiggerTimes;
        }
        
        this._effectData.add(effect.id, effData);
        if (this._data.IsBezier){

            let xDistance = endPosition.x - startPosition.x;
            let fixDir = xDistance >= 0 ? 1 : -1;
            let offset = PosUtils.Ins.impl(this._data.BezierOffset);
            offset.x = offset.x * fixDir;
            if (this._data.IsRandomBezier)
            {
                let randomDir = RandomUtils.getRandomInt(0, 1) > 0 ? 1 : -1;
                offset.x += RandomUtils.getRandomNumber(0, this._data.BezierRandomOffset.x);
                offset.y += RandomUtils.getRandomNumber(0, this._data.BezierRandomOffset.y);
                offset.y *= randomDir;
            }

            let p1 = PosUtils.Ins.impl(startPosition).addSelf(offset);
            //子弹长度修正
            let to = PosUtils.Ins.impl(p1).subtract(startPosition).normalizeSelf();
            if(cc.Vec3.distance(startPosition, p1) < this._data.BulletEffectLenth){
                //无穷接近于终点
                startPosition.set(p1);
                startPosition.subSelf(to.multiplyScalar(0.1));
            }else{
                startPosition.addSelf(to.multiplyScalar(this._data.BulletEffectLenth));
            }
            //计算角度
            let angle = Math.atan2((p1.y - startPosition.y), (p1.x - startPosition.x));
            effect.angle = angle * (180/Math.PI);
            effect.position = startPosition;

            let  motion = new BezierMotion();
            motion.init(effect.id, startPosition, endPosition, p1, this._data.Speed, this._data.Ease);
            motion.addListener(MotionEventTypes.Complete, this.bulletFlyCompleteHandler, this)
            motion.addListener(MotionEventTypes.Update, this.bulletFlyUpdateHandler, this)
            this._motionData.add(effect.id, motion);

            PosUtils.Ins.recover(p1);
            PosUtils.Ins.recover(offset);
            PosUtils.Ins.recover(to);
        }else if(this._data.IsParabola){
            //抛物线

            let maxY = Math.max(startPosition.y, endPosition.y) + this._data.ParabolaHeight;
            let upPos = PosUtils.Ins.implXYZ((startPosition.x + endPosition.x)* 0.3, maxY, 0);
            //子弹长度修正
            let to = PosUtils.Ins.impl(upPos).subtract(startPosition).normalizeSelf();
            if(cc.Vec3.distance(startPosition, upPos) < this._data.BulletEffectLenth){
                //无穷接近于终点
                startPosition.set(upPos);
                startPosition.subSelf(to.multiplyScalar(0.1));
            }else{
                startPosition.addSelf(to.multiplyScalar(this._data.BulletEffectLenth));
            }
            
            //计算角度
            let angle = Math.atan2((upPos.y - startPosition.y), (upPos.x - startPosition.x));
            effect.angle = angle * (180/Math.PI);
            effect.position = startPosition;

            let  motion = new BezierMotion();
            motion.init(effect.id, startPosition, endPosition, upPos, this._data.Speed, this._data.Ease);
            motion.addListener(MotionEventTypes.Complete, this.bulletFlyCompleteHandler, this)
            motion.addListener(MotionEventTypes.Update, this.bulletFlyUpdateHandler, this)
            this._motionData.add(effect.id, motion);

            PosUtils.Ins.recover(upPos);
            PosUtils.Ins.recover(to);
            
        }else{

            //子弹长度修正
            let to = PosUtils.Ins.impl(endPosition).subtract(startPosition).normalizeSelf();
            if(cc.Vec3.distance(startPosition, endPosition) < this._data.BulletEffectLenth){
                //无穷接近于终点
                startPosition.set(endPosition);
                startPosition.subSelf(to.multiplyScalar(0.1));
            }else{
                startPosition.addSelf(to.multiplyScalar(this._data.BulletEffectLenth));
            }
            
            //计算角度
            let angle = Math.atan2((endPosition.y - startPosition.y), (endPosition.x - startPosition.x));
            effect.angle = angle * (180/Math.PI);
            effect.position = startPosition;
            let  motion = new UniformlinearMotion();
            motion.init(effect.id, startPosition, endPosition, this._data.Speed);
            motion.addListener(MotionEventTypes.Complete, this.bulletFlyCompleteHandler, this)
            motion.addListener(MotionEventTypes.Update, this.bulletFlyUpdateHandler, this)
            this._motionData.add(effect.id, motion);
            PosUtils.Ins.recover(to);
        }

    }

    /**
     * @description: 子弹飞行播放过程
     * @param args
     * @return: 
     */
    private bulletFlyUpdateHandler(motion:BaseMotion, args:any[])
    {
        let effectID = args[0]
        let pos = args[1]
        let dir = args[2];
        let angleInDegrees = args[3];   
        if(dir){
            let angle = Math.atan2(dir.y, dir.x);
            let anglePi = angle * (180/Math.PI);
            this.blackboard?.effectMgr.setEffectAngle(effectID, anglePi);
        }else if(angleInDegrees) {
            // this.blackboard?.effectMgr.setEffectAngle(effectID, angleInDegrees);
            
        }
        this.blackboard?.effectMgr.setEffectPos(effectID, pos)
    }

    /**
     * @description: 子弹飞行播放完毕
     * @param args
     * @return: 
     */
    private bulletFlyCompleteHandler(motion:BaseMotion, args:any[])
    {
        let effectID = args[0]
        let pos = args[1];
        this.playShake();
        motion.removeListener(MotionEventTypes.Complete, this.bulletFlyCompleteHandler, this);
        motion.removeListener(MotionEventTypes.Update, this.bulletFlyUpdateHandler, this);
        this.removeEffect(effectID)

        let effData = this._effectData.getValue(effectID);
        // this.log("bulletFlyCompleteHandler", effectID, pos.x, pos.y, effData.skillVoIdx)
        if(effData){
            effData.isMoveDone = true;
            if(this._data.IsAoe){
                this.triggerAoeHitEffect();
            }else{
                this.playHitEffect(effData.skillVoIdx, pos);
            }
            //移除子弹特效
            this.blackboard?.effectMgr.removeEffect(effectID);
        }
    }

    /**
     * @description: 播放击中特效
     */
    private playHitEffect(skillVoIdx:number, pos: cc.Vec3)
    {
        let skillVo = this._skillVoList.get(skillVoIdx);
        if(this.triggerSingleHitEffect(skillVo, pos)){
            this.playHitBack();
            this.playHitFly();
            this.playSound();
        }
    }


    /**
     * @description: 触发伤害
     * @param {type} 
     * @return: 
     */
    private triggerEffect(effData: BulletData)
    {
        if (this._data.IsTriggerAffect)
        {
            let skillVo = this._skillVoList.get(effData.skillVoIdx);
            if(skillVo){
                if(this._data.IsTriggerMulti){
                    if(skillVo.isEventRes){
                        if(effData.tiggerCount == this._data.TiggerTimes){
                            
                            //传递多段数据
                            let t = this.blackboard.readStringData(skillVo.effectId.toString());
                            if(!t || t == ""){
                                let mulInfo = {
                                    //分段伤害
                                    TiggerTimes: this._data.TiggerTimes,
                                    TriggerInterval: this._data.TriggerInterval
                                }
                                this.blackboard.writeStringData(skillVo.skillId.toString(), JSON.stringify(mulInfo));
                            }
                            // this.log("执行效果", newRes, new Date());
                            this.blackboard?.executeRes(skillVo);
                        }

                    }else{
                        let newRes =  skillVo.clone();
                        newRes.baseResVo.value = Math.floor(newRes.baseResVo.value / this._data.TiggerTimes);
                        if(effData.tiggerCount == 1){
                            //最后一个buff结算掉
                        }else{
                            newRes.baseResVo.buffAdd = undefined;
                            newRes.baseResVo.buffRemove = undefined;
                        }
                        // this.log("执行效果", newRes, new Date());
                        this.blackboard?.executeRes(newRes);
                    }
                }else{
                    // this.log("执行效果", new Date(), skillVo)
                    this.blackboard?.executeRes(skillVo);
                }
            }
        }
    }

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){

            if(this._emptyFrame){
                this._emptyFrame = false;
                return 
            }

            let willRemoveID = []
            let isAllCmp = true;

            let done = this.onUpdateHitDataHandler(deltaTime);

            for (let i = 0; i < this._effectData.length; i++) {
                let effData = this._effectData.getValueByIndex(i);
                if(!effData || effData.isDone) continue;
                if(effData.isMoveDone){
                    //运动执行完成
                    effData.delayTime -= deltaTime;
                    if(effData.delayTime < 0){
                        if(effData.tiggerCount <= 0){
                            effData.isDone = true;
                            willRemoveID.push(effData.effectID);
                        }else{
                            this.triggerEffect(effData);
                            effData.delayTime = this._data.TriggerInterval;
                            effData.tiggerCount = effData.tiggerCount - 1;
                            isAllCmp = false
                        }
                    }else{
                        isAllCmp = false
                    }
                }else{
                    let motion = this._motionData.getValue(effData.effectID);
                    motion?.onUpdate(deltaTime);
                    isAllCmp = false
                }
            }

            for (let i = 0; i < willRemoveID.length; i++) {
                let id  = willRemoveID[i];
                this._effectData.remove(id);
            }

            if(isAllCmp && done){
                this._status = BtParserStatusType.Complete
                this.doAfterHitRes();
                this.onDestory();
            }
        }
    }

    public getCostTime(){
        let ret = super.getCostTime();
        ret += (200 / this._data.Speed);
        return ret;
        
    }

    /**
     * @description: 播放音效
     */
    private playBulletSound()
    {
        if (this._data.BulletSound != null && this._data.BulletSound.length > 0){
            this.blackboard.playSound(this._data.Sound);
        }
    }

     public onDestory(){
        for (let i = 0; i < this._motionData.length; i++) {
            let m = this._motionData.getValueByIndex(i);
            m?.onDestory();
        }
        this._motionData.clear()
        this._effectData.clear();
        this.removeAllEffect();
        super.onDestory();
     }
}