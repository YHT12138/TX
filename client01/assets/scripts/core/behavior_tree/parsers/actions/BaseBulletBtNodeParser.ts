/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { DirectionType } from "../../types/DirectionType";
import { EffectActionBtNodeParser } from "./EffectActionBtNodeParser";
import { BattleCampPosType, BATTLE_EFFECT_POS } from "../../../../module/battle/define/BattleClientDef";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { List } from "../../../../extension/basecore/List";
import { BaseBulletBtNodeVo } from "../../data/action/bullets/BaseBulletBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { BattlePathUtils } from "../../../../module/battle/utils/BattlePathUtils";
import { BattleEffectPool } from "../../componets/effect/BattleEffectPool";
import { PosUtils } from "../../../utils/PosUtils";

class BattleHitBackData {
    tmpNode: cc.Node = undefined;
    tween: cc.Tween = undefined;
    time: number;
    battleUUID: string = ""; //由于表现需要连贯，行为树表现可能发生在战斗切换过程
    sPos: cc.Vec3;
    posLst: cc.Vec3[] = [];
    entityID: number;
    timeout: number = 5;

    public destory(){
        this.tween.stop();
        this.tween = undefined;
        this.tmpNode.destroy();
        this.tmpNode = undefined;
        PosUtils.Ins.recover(this.sPos);
        for (let i = 0; i < this.posLst.length; i++) {
            PosUtils.Ins.recover(this.posLst[i]);
        }
        this.posLst.length = 0;
        this.timeout = 5;
        this.sPos = undefined;
    }
}

/*
* effectID 为0的均不做表现处理
*/

@RefClass
export abstract class BaseBulletBtNodeParser<T extends BaseBulletBtNodeVo>  extends EffectActionBtNodeParser<T>
{
    private _willTiggr : boolean = false;

    private _tiggerTime: number = 0; //触发时间
    private _tiggerCount: number = 1;//触发次数

    private _hitTime = 0; //受击阶段的表现时间
    private _delayTime = 0;
    private _playedHitback = false;
    private _playedHitfly = false;

    private _hitBackData : List<BattleHitBackData> = new List<BattleHitBackData>();

    public abstract doActionOnce();

    /**
     * @returns 初始化多段伤害
     */
    protected intHitData(){
        
        this._hitTime = 0;
        this._delayTime = 0;
        this._tiggerCount = 0;
        this._tiggerTime = 0;
        this._playedHitback = false;
        this._playedHitfly = false;
        if(this._data.IsTriggerAffect){
            this._tiggerCount = 1;

            //触发伤害
            this._delayTime = this._data.DelayTriggerTime;
            
            //多段伤害
            if(this._data.IsTriggerMulti){
                let t1 = this._data.TriggerInterval * (this._data.TiggerTimes - 1);
                this._hitTime = Math.max(this._hitTime, t1);
                this._tiggerCount= this._data.TiggerTimes 
            }

            //击退表现
            if(this._data.IsHitback){
                let t2 = this._data.HitbackTime + this._data.HitbackDelayTime + this._data.HitbackBackTime;
                this._hitTime = Math.max(this._hitTime, t2);
            }

            //击飞表现
            if(this._data.IsHitfly){
                let t3 = this._data.HitflyTime + this._data.HitflyDelayTime + this._data.HitflyBackTime;
                this._hitTime = Math.max(this._hitTime, t3);
            }

            // this.log("初始数据", this._hitTime, this._delayTime, this._tiggerTime, this._tiggerCount);
        }
        return 
    }

    protected onUpdateHit(dt: number){
        if(this._data.IsTriggerAffect){
            if(this._delayTime <= 0){
                this._hitTime -= dt;

                this.onUpdateHitDataHandler(dt);
                
                //受击时间内处理多段伤害与击退表现
                if (this._tiggerCount > 0)
                {
                    this.playHitBack();
                    this._tiggerTime -= dt;
                    if(this._tiggerTime < 0){
                        this.triggerAffectHandler()
                        this._tiggerCount --;
                        this._tiggerTime = this._data.TriggerInterval;
                    }
                }else{
                    if(this._hitTime < 0){
                        this._status = BtParserStatusType.Complete;
                        this.onDestory();
                    }
                }
            }else{
                this._delayTime -= dt;
            }
        }else{
            this._status = BtParserStatusType.Complete;
            this.onDestory();
        }
    }

    /**
     * @description: 播放受击特效
     */
    protected triggerAllHitEffectOneByOne()
    {
        if(!this.blackboard){
            return
        }
        this._willTiggr = false;
        for(let i = 0; i < this._skillVoList.length; i ++){
            let skillVo = this._skillVoList.get(i)
            this._willTiggr = this.triggerSingleHitEffect(skillVo) || this._willTiggr;
        }
    }

    /**
     * @description: 播放受击特效
     */
    protected triggerSingleHitEffect(skillVo: SkillVo, pos ?: cc.Vec3)
    {
        if(!skillVo || !skillVo.entityId || skillVo.entityId <= 0 || skillVo.effectId == 0){
            return false;
        }

        if(!BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
            return false;
        }
        
        let position = PosUtils.Ins.impl();
        if(pos){
            position.set(pos);
        }else{
            this.blackboard.getEntityPos(skillVo.entityId, position);
        }

        let targetScale = this.blackboard.getEnitiyScale(skillVo.entityId);
        let campPos = this.blackboard.getEntityCampPosType(skillVo.entityId);
        // console.log("目标坐标", skillVo.entityId, targetPos.x, targetPos.y, this._data.EffectPath)
        let dir =  campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
        //获取起始位置
        this._data.EffectOffset = cc.v3(this._data.EffectOffset.x, 70, this._data.EffectOffset.z);// 默认特效位置 近程
        console.log("pos - 近",this._data.EffectOffset)
        let offset = PosUtils.Ins.impl(this._data.EffectOffset);
        
        offset.multiplyScalar(targetScale)
        offset.x = offset.x * dir;
        position.addSelf(offset);
        this.addHitEffect(position, dir, this._data.Rotate);
        PosUtils.Ins.recover(position);
        PosUtils.Ins.recover(offset);
        return true;
        
     }

    /**
     * @description: 播放Aoe特效
     */
    protected triggerAoeHitEffect()
    {
        if(!this.blackboard){
            return
        }
        this._willTiggr = false;
        let targetCamp = undefined;
        for(let i = 0; i < this._skillVoList.length; i ++){
            let skillVo = this._skillVoList.get(i)
            if(!skillVo || !skillVo.entityId || skillVo.entityId <= 0 || skillVo.effectId == 0){
                continue;
            }
            if(!BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                continue;
            }
            targetCamp = BattleUtils.GetCampByID(skillVo.entityId)
            break;
        }

        if (targetCamp){

            let targetCampPos = this.blackboard.getCampPosType(targetCamp);

            let posFlag = `${targetCampPos}${2}`
            // this.log("目标坐标",targetCamp, targetCampPos, posFlag, this._data.EffectPath)
            let posOffset = BATTLE_EFFECT_POS[posFlag.toString()];
            let position = PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0);
            let dir = targetCampPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
            position.addSelf(this._data.EffectOffset);
            this.addHitEffect(position, dir, this._data.Rotate);
            PosUtils.Ins.recover(position);
            this._willTiggr = true;
        }
     }

    /**
     * @description: 镜头震动
     */
    protected playShake()
    {
        if (this._data.IsTriggerShake && this._willTiggr && this.blackboard)
            this.blackboard.shakeCamera(this._data.ShakeDuration, this._data.ShakeRange, this._data.ShakeCount, this._data.ShakeDecay);
    }

    /**
     * @description: 播放音效
     */
    protected playSound()
    {
        if (this._data.Sound != null && this._willTiggr && this._data.Sound.length > 0){
            this.blackboard.playSound(this._data.Sound);
        }
    }

    /**
     * @description: 触发击退
     */
    protected playHitBack()
    {
        if(this._playedHitback) return ;

        this._playedHitback = true;

        if(!this._data.IsHitback){
            return
        }

        for(let i = 0; i < this._skillVoList.length; i ++){
            let skillVo = this._skillVoList.get(i)

            if(!skillVo || !skillVo.entityId || skillVo.entityId <= 0 || skillVo.effectId == 0){
                continue;
            }
            
            if(!BehaviorTreeUtils.canBeHit(this.blackboard, skillVo)){
                continue;
            }

            if(!BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                continue;
            }
            
            let startPos = this.blackboard.getEntityInitPos(skillVo.entityId)
            let scale = this.blackboard.getEnitiyScale(skillVo.entityId);
            let campPos = this.blackboard.getEntityCampPosType(skillVo.entityId);
            if (startPos){
                let dir =  campPos ==BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
                let startPos1 = PosUtils.Ins.impl(startPos);
                let startPos2 = PosUtils.Ins.impl(startPos);
                let targetPos = PosUtils.Ins.impl(startPos);
                targetPos.x += -dir*this._data.HitbackDistance;
                
                // this.log("目标坐标", skillVo.entityId, targetPos.x)
                let data = new BattleHitBackData();
                data.tmpNode = new cc.Node();
                data.tmpNode.position = startPos2;
                data.posLst.push(targetPos)
                data.posLst.push(startPos1)
                data.posLst.push(startPos2)

                let timeScale = this.blackboard.getTimeScale();
                let tween = cc.tween(data.tmpNode);
                tween.to(this._data.HitbackTime / timeScale, { position : targetPos}, EaseUtils.GetEaseData(EaseType.OutQuart));
                tween.delay(this._data.HitbackDelayTime / timeScale);
                tween.to(this._data.HitbackBackTime / timeScale, { position : startPos1}, EaseUtils.GetEaseData(EaseType.Linear));
                tween.start();

                let totleTime = this._data.HitbackTime + this._data.HitbackDelayTime + this._data.HitbackBackTime;
                data.sPos = PosUtils.Ins.impl(startPos);
                data.tween = tween;
                data.time = totleTime;
                data.entityID = skillVo.entityId;
                data.battleUUID = this.blackboard.battleUUID;
                this._hitBackData.add(data);
                PosUtils.Ins.recover(startPos);
            }
            
        }
    }


    /**
     * @description: 触发击飞
     */
    protected playHitFly()
    {
        if(this._playedHitfly) return ;

        this._playedHitfly = true;

        if(!this._data.IsHitfly){
            return
        }

        for(let i = 0; i < this._skillVoList.length; i ++){
            let skillVo = this._skillVoList.get(i)

            if(!skillVo || !skillVo.entityId || skillVo.entityId <= 0 || skillVo.effectId == 0){
                continue;
            }
            
            if(!BehaviorTreeUtils.canBeHit(this.blackboard, skillVo)){
                continue;
            }

            if(!BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                continue;
            }
        
            let startPos = this.blackboard.getEntityInitPos(skillVo.entityId);
            let scale = this.blackboard.getEnitiyScale(skillVo.entityId);
            if (startPos){
                let targetPos = PosUtils.Ins.impl(startPos);
                let startPos1 = PosUtils.Ins.impl(startPos);
                let startPos2 = PosUtils.Ins.impl(startPos);

                targetPos.y += this._data.HitflyDistance;

                // this.log("目标坐标", skillVo.entityId, targetPos)
                let data = new BattleHitBackData();
                data.tmpNode = new cc.Node();
                data.tmpNode.position = startPos2;
                data.posLst.push(targetPos)
                data.posLst.push(startPos1)
                data.posLst.push(startPos2)
                let timeScale = this.blackboard.getTimeScale();
                let tween = cc.tween(data.tmpNode);
                tween.to(this._data.HitflyTime / timeScale, { position : targetPos}, EaseUtils.GetEaseData(EaseType.Linear));
                tween.delay(this._data.HitflyDelayTime / timeScale);
                tween.to(this._data.HitflyBackTime / timeScale, { position :startPos1}, EaseUtils.GetEaseData(EaseType.OutQuart));
                tween.start();
                let totleTime = this._data.HitflyTime +this._data.HitflyDelayTime + this._data.HitflyBackTime 
                data.sPos =PosUtils.Ins.impl(startPos);
                data.tween = tween;
                data.time = totleTime;
                data.entityID = skillVo.entityId;
                data.battleUUID = this.blackboard.battleUUID;
                this._hitBackData.add(data);
                PosUtils.Ins.recover(startPos);
            }
        }
    }

    //移动更新
    protected onUpdateHitDataHandler(dt: number)
    {
        //时间可能会不一致
        let done = true;
        if(this._playedHitback || this._playedHitfly){
            for(let i = this._hitBackData.length - 1; i>=0; i--){
                let data = this._hitBackData[i];
                if(this.blackboard && data.battleUUID == this.blackboard.battleUUID){
                    let life = this.blackboard.getEntityLife(data.entityID);
                    if(life<=0){
                        data.time < 0
                    }else{
                        this.blackboard.setEntityPos(data.entityID, data.tmpNode.position);
                    }
                }
                data.time -= dt;
                data.timeout -= dt;
                if(data.time < 0 || data.timeout < 0){
                    if(this.blackboard && data.battleUUID == this.blackboard.battleUUID){
                        let life = this.blackboard.getEntityLife(data.entityID);
                        if(life > 0){
                            this.blackboard.setEntityPos(data.entityID, data.sPos);
                        }
                    }
                    data.destory();
                    this._hitBackData.removeAt(i);
                }
            }
            done = this._hitBackData.length <= 0;
        }
        return done;
    }

    /**
     * @description: 播放受击特效
     */
    protected addHitEffect(position: cc.Vec3, dir: DirectionType , angle: number)
    {
        if(this._data.EffectPath && this._data.EffectPath != ""){

            let path = BattlePathUtils.getSkillEffectPath(this._data.EffectPath);
            let effect = BattleEffectPool.Ins.get(path);
            effect.animationName = this._data.EffectName;
            effect.pathWillLoad = path;
            effect.isLoop = false;
            //获取起始位置
            // console.log("特效位置", position.x, position.y);
            effect.position = position;
            effect.angle = angle;
            effect.scale = new cc.Vec3(this._data.Scale, this._data.Scale,this._data.Scale);
            effect.flipX = this._data.FlipX
            effect.flipY = this._data.FlipY;
            effect.layer = this._data.EffectLayerType;
            effect.configSpeedRate = this._data.SpeedRate;

            if(this._data.IgnoreFaceTo){
                effect.direction = DirectionType.Front;
            }else{
                effect.direction = dir;
            }
            
            this.addEffect(effect);
        }
    }

    /**
     * @description: 触发伤害
     * @param {type}
     * @return: 
     */
    private triggerAffectHandler()
    {
        if (this.blackboard)
        {
            for(let i = 0; i < this._skillVoList.length; i ++){
                let skillVo = this._skillVoList.get(i);
                if(BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, this._data.AffectId)){
                    if(this._data.IsTriggerMulti){
                        if(skillVo.isEventRes){
                            // this.log("执行效果", skillVo, new Date());
                            if(this._tiggerCount == this._data.TiggerTimes){
                                // this.log("执行效果", new Date(), skillVo)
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
                                this.blackboard?.executeRes(skillVo);
                            }
                        }else{
                            let newRes =  skillVo.clone();
                            newRes.baseResVo.value = Math.floor(newRes.baseResVo.value / this._data.TiggerTimes);
                            if(this._tiggerCount == 1){
                                //最后一个buff结算掉
                            }else{
                                newRes.baseResVo.buffAdd = undefined;
                                newRes.baseResVo.buffRemove = undefined;
                            }
                            // this.log("执行效果", newRes, new Date());
                            this.blackboard.executeRes(newRes);
                        }
                    }else{
                        this.blackboard.executeRes(skillVo);
                    }
                }
            }
        }
    }

    public getCostTime() : number{
        let ret = 0;

        if(this._data.IsTriggerAffect){
            //触发伤害
            ret += this._data.DelayTriggerTime;
            let hitTime = 0;
            //多段伤害
            if(this._data.IsTriggerMulti){
                let t1 = this._data.TriggerInterval * (this._data.TiggerTimes - 1);
                hitTime = Math.max(hitTime, t1);
                this._tiggerCount= this._data.TiggerTimes 
            }

            //击退表现
            if(this._data.IsHitback){
                let t2 = this._data.HitbackTime + this._data.HitbackDelayTime + this._data.HitbackBackTime;
                hitTime = Math.max(hitTime, t2);
            }

            //击飞表现
            if(this._data.IsHitfly){
                let t3 = this._data.HitflyTime + this._data.HitflyDelayTime + this._data.HitflyBackTime;
                hitTime = Math.max(hitTime, t3);
            }
            ret += hitTime;
        }
        
        return ret;
    }

    onDestory(){
        for(let i = 0; i < this._hitBackData.length; i++){
            let data = this._hitBackData.get(i);
            data.destory();
        }
        this._hitBackData.clear();
        this._playedHitback = false;
        this._playedHitfly = false;
        super.onDestory();
    }
}