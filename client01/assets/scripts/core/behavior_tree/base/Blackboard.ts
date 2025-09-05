import { IBattleBridge } from './IBattleBridge';
import {IBlackboardEffect} from '../componets/effect/base/IBlackboardEffect'
import { EffectManager } from '../componets/effect/EffectManager';
import { SkillVo } from '../BehaviorGloableDef';
import { IBTPlayerObjts } from '../componets/render/IBTPlayerObj';
import { IBtNodeParser } from '../parsers/base/IBtNodeParser';
import { IStoryBridge } from './IStoryBridge';
import { Dictionary } from '../../../extension/basecore/Dictionary';
import { List } from '../../../extension/basecore/List';
import { DirectionType } from '../types/DirectionType';
import { BattleCampPosType } from '../../../module/battle/define/BattleClientDef';

const { ccclass } = cc._decorator;

/**
 * 黑板信息
 * @export
 * @class Blackboard
 * @extends {Blackboard}
 */
@ccclass
export abstract class Blackboard extends cc.Component implements IBattleBridge, IBlackboardEffect, IBTPlayerObjts, IStoryBridge {

    blackboardData: Dictionary<string, string> = new Dictionary<string, string>();

    public writeStringData(key:string, data:string){

        if(this.blackboardData.contains(key)){
            this.blackboardData.overlay(key, data);
        }else{
            this.blackboardData.add(key, data);
        }
    }

    public readStringData(key:string): string{
        return this.blackboardData.getValue(key);
    }

    public clearStringData(){
        this.blackboardData.clear();
    }

    public abstract getSceneBgPos(): cc.Vec3;
    
    public abstract setScenePos(pos: cc.Vec3);

    public abstract setBattleRound(round: number): void;

    public abstract getEntityData(entityID : number): any;

    public abstract setEntityMoveSpeed(entityID : number, speed: number) : void;
    
    public abstract getEntityPos(entityID : number, out ?: cc.Vec3): cc.Vec3;

    public abstract getEnitiyScale(entityID : number): number;

    public abstract getEntityInitPos(entityID : number, out ?: cc.Vec3): cc.Vec3;
    
    public abstract setEntityPos(entityID : number, pos: cc.Vec3) : void;

    public abstract setEntityVisible(entityID : number, visible: boolean) : void;

    public abstract setEntityDirection(entityID: number, direction: DirectionType): void;

    public abstract setEntityOpatity(entityID : number, opacity: number) : void;

    public abstract onEnitityBeiginAction(entityID: number): void;
    
    public abstract onEnitityEndAction(entityID: number):void;

    public abstract updateEntityLife(entityID: number, life: number): void;
    
    public abstract getEntityLife(entityID: number): number;

    public abstract updateEntityAnger(entityID: number, anger: number): void;

    public abstract getCampPosType(camp: number): BattleCampPosType;
    
    public abstract getEntityCampPosType(entityID: number): BattleCampPosType;

    public abstract executeRes(res: SkillVo): void;
    
    public abstract yellSkill(entityID: number, skillID : number): void;

    public callEntity(entityID: number): void {};

    public getEntitySkinType(entityID: number) : number { return 0};

    public resetEntity(entityID: number, time: number): void {};

    public abstract playAction(entityID: number, action: string, timeScale: number, timeScaleReset: boolean, mix: number): void;
    
    public abstract shakeCamera(time:number, range:number, count:number, decay:number): void;
    
    public abstract playCameraAnimation(name: string): void;
    
    public abstract play() : void;

    public abstract pause() : void;

    public abstract setTimeScale(value: number): void;
    
    public abstract getTimeScale(): number;

    public abstract playBattleStart(): void;
    
    public abstract playBattleEnd(): void;

    public abstract playSound(path: string): void;

    public abstract startRecordHit(entityID: number, skillID: number): void;

    public abstract finishRecordHit(): void;
    
    public abstract doExpress(string:string, params:any): any;

    public abstract effectMgr: EffectManager;

    public abstract readonly battleUUID: string;

    startPlay(){};
    createRole(pid: number, name: string, modle: string, pos: cc.Vec2, dir: number, visible: boolean, block: boolean) {};
    showDialogue(contentId: number, isFirst: boolean, isLast: boolean, callback: ()=>void) {};
    setFullBlackOpacity(opacity: number, duration: number, callback: ()=>void) {};
    setChapterNameOpacity(opacity: number, duration: number, callback: ()=>void) {};
    setBlackOpacity(opacity: number, duration: number, callback: ()=>void) {};
    removeRole(pid: number){};
    endPlay(){};
    skillPlayDone(entityID: number, skillID: number): void {}
    focusEntites(entites: List<number>) {};
    
}
