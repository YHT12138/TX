import { List } from "../../../extension/basecore/List";
import { BattleCampPosType } from "../../../module/battle/define/BattleClientDef";
import { SkillVo } from "../BehaviorGloableDef";
import { IBtNodeParser } from "../parsers/base/IBtNodeParser";
import { DirectionType } from "../types/DirectionType";
/**
 * @description: 
 * @author: Zeros
 */
export interface IBattleBridge
{
    writeStringData(key:string, data:string): void;

    readStringData(key:string): string;

    clearStringData(): void;

    setBattleRound(round: number): void;

    getEntitySkinType(entityID: number): number;

    getSceneBgPos(): cc.Vec3;
    
    setScenePos(pos: cc.Vec3);

    getEntityData(entityID : number) : any;

    setEntityMoveSpeed(entityID : number, speed: number) : void;
    
    getEntityPos(entityID : number, out ?: cc.Vec3): cc.Vec3;

    getEntityInitPos(entityID : number, out ?: cc.Vec3): cc.Vec3;

    setEntityPos(entityID : number, pos: cc.Vec3) : void;

    setEntityVisible(entityID : number, visible: boolean) : void;

    setEntityOpatity(entityID : number, opacity: number) : void;

    setEntityDirection(entityID : number, direction: DirectionType) : void;

    onEnitityBeiginAction(entityID: number): void;
    
    onEnitityEndAction(entityID: number):void;
    
    updateEntityLife(entityID: number, life: number): void;

    getEntityLife(entityID: number): number;

    getCampPosType(camp: number): BattleCampPosType;

    getEntityCampPosType(entityID: number): BattleCampPosType;

    updateEntityAnger(entityID: number, anger: number): void;

    executeRes(res: SkillVo): void;
    
    yellSkill(entityID: number, skillID : number): void;

    callEntity(entityID: number): void;

    resetEntity(entityID: number, time: number): void;

    playAction(entityID: number, action: string, timeScale: number, timeScaleReset: boolean, mix: number): void;

    playCameraAnimation(name: string): void;

    readonly battleUUID: string;

    getTimeScale(): number;
    
    /**
     * @description: 震动摄像机动画
     * @param time 持续时间
     * @param range 幅度(y)
     * @param count 震动次数
     * @param decay 衰减系数
     */
    shakeCamera(time:number, range:number, count:number, decay:number): void;
    
    playBattleStart(): void;
    
    playBattleEnd(): void;

    skillPlayDone(entityID: number, skillID: number): void;
    
    //聚焦
    focusEntites(entites: List<number>): void;

    //记录连击
    startRecordHit(entityID: number, skillID: number): void;
    finishRecordHit(): void;

    //表达式运算
    doExpress(string:string, params:any): any;
}