import { BaseComponent } from "../../../extension/components/BaseComponent";
import { SkillVo } from "../../../core/behavior_tree/BehaviorGloableDef";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleAIMainLoop } from "../ai/BattleAIMainLoop";
import { BattleAIMode2MainLoop } from "../ai/BattleAIMode2MainLoop";
import { BattleAIUtils } from "../ai/BattleAIUtils";
import { BattleAIWorldData } from "../ai/data/BattleAIWorldData";
import { BattleAITriggerMgr } from "../ai/skills/trigger/BattleAITriggerMgr";
import { BattleEntityData } from "../data/BattleDataDefine";
import { BattleAIMode, BattleWinWay } from "../define/BattleClientDef";
import { BattleResTypes } from "../types/BattleResTypes";
import { IBattleAgency } from "./IBattleAgency";
import { IBattleAIListener } from "./IBattleAIListener";

const { ccclass, property, menu } = cc._decorator;

const AI_PROCRESS_TIME = 0.1// 0.1秒执行一次AI检查
const AI_PROCRESS_CHECK_TIMEOUT = 20// 10执行一次防止卡住测试

@ccclass
@menu("业务组件/Battle/BattleAI")
export class BattleAI extends BaseComponent implements IBattleAIListener {

    _isInited = false;
    _torchDt = 0;
    _torchInterval: number = 0.1;

    world: BattleAIWorldData = undefined
    _auto: boolean;
    _timeScale: number = 1;

    _aiMode: BattleAIMode;

    onLoad() {
        this._isInited = false;
        this.world = new BattleAIWorldData();
    }

    private _runing = false;
    private _checkValid = true;

    public play(){
        this._runing = true;
        this._validTime = AI_PROCRESS_CHECK_TIMEOUT * this._timeScale;
    }

    private static _updateFun: (world: BattleAIWorldData, dt: number)=>void = undefined;
    public init(agency: IBattleAgency, aiMode: BattleAIMode, uuid: string, maxRound: number){
        this.world.agency = agency;
        this.world.uuid = uuid;
        this.world.willInNextRound = true;
        this.world.maxRound = maxRound;
        this._checkValid = false;
        this._aiMode = aiMode;
        switch(aiMode){
            case BattleAIMode.GUIDE:{
                BattleAI._updateFun = BattleAIMainLoop.procress
                this.world.winWay = BattleWinWay.Guide
                break;
            }
            case BattleAIMode.NORMAL:{
                BattleAI._updateFun = BattleAIMainLoop.procress
                this.world.winWay = BattleWinWay.Normal
                this._checkValid = true;
                break;
            }
            case BattleAIMode.ONLY_TORCH:{
                BattleAI._updateFun = BattleAIMode2MainLoop.procress
                break;
            }
        }
    }

    public stop(){
        this._runing = false;
    }
    
    public attack(pos:cc.Vec3){
        this.torchAttack(pos);
    }

    public autoAttack(v: boolean){
        if(this._auto != v){
            this.world.lastTorchCmd = undefined
        }
        this._auto = v;
    }

    public setTorchInterval(v: number){
        this._torchInterval = Math.max(v, 0.1);
    }

    private torchAttack(pos?: cc.Vec3){
        if(this._torchDt > this._torchInterval){
            if(this.world.isEnd || !this._runing){
                BattleAIUtils.torchFakeAttack(this.world, pos);
            }else{
                this.world.cmd.push({
                    pos: pos,
                })
            }
            this._torchDt = 0;
        }
    }

    start() {
        this._isInited = true;
    }

    public addEntity(entity :BattleEntityData){
        // console.log("entity的输入数据", entity);
        let data = BattleAIUtils.createAIEntityByData(entity);
        this.world.entites.setValue(data.id, data);
        this.world.isEnd = false;
    }


    public resetEntityInitAttr(entityID: number, attrType: EAttrType_Battle_Enum, value: number){
        let entity = this.world.entites[entityID];
        if(entity){
            //@ts-ignore
            entity.attr[attrType]._initValue = value;
        }
    }

    public updateEntityAttr(entityID: number, attrType: EAttrType_Battle_Enum, value: number){
        let entity = this.world.entites[entityID];
        if(entity){
            //@ts-ignore
            let cur = entity.attr[attrType].value;
            let t = value - cur;
            entity.attr[attrType].add(t, 0);
        }
    }


    setTimeScale(value: number) {
        this._timeScale = value
    }

    getTimeScale(): number {
        return this._timeScale
    }

    reset(){
        this.world.clear();
        this._checkTime = 0;
        BattleAITriggerMgr.Ins.clear();
        this._runing = false;
        this._battleValid = true;
    }

    clear(){
        this._battleValid = true;
        this.world.clear();
        BattleAITriggerMgr.Ins.clear();
        this._checkTime = 0;
        this._runing = false;
    }

    
    ////////////////////////////////////AI事件回调////////////////////////////////////

    public onExecuteRes(res: SkillVo): void {
        if(this._aiMode && this._aiMode != BattleAIMode.ONLY_TORCH){
            if(res.resType == BattleResTypes.Cmd){
                //火炬结算
                this.world.triggerCmdRes.push(res);
            }else{
                this.world.triggerSkillRes.push(res);
            }
        }
    }

    public onExecuteResFor2(res: SkillVo){
        if(this._aiMode && this._aiMode == BattleAIMode.ONLY_TORCH){
            if(res.baseResVo.life <= 0){
                this.updateEntityAttr(res.entityId, EAttrType_Battle_Enum.Life, res.baseResVo.life);
            }
        }
    }

    public onSkillPlayDone(entityID: number, skillID: number): void {
        // console.log("播放结束", entityID, skillID);
        this.world.skillDone.push({sourceID : entityID,  skillID: skillID});
    }

    public onSetMulDamageInfo(effectID: number, data: { TiggerTimes: number; TriggerInterval: number; }) {
        this.world.mulDamageConfig[effectID] = data;
    }

   ////////////////////////////////////AI事件回调////////////////////////////////////


    private _checkTime: number = 0;
    ///////////////////////////////////////战斗卡死检测/////////////////////////////////////////

    private _battleValid: boolean = true;
    private _validTime = AI_PROCRESS_CHECK_TIMEOUT;
    private _validStr : string = "";
    private checkVaild(dt: number){
        this._validTime -= dt;
        if(this._validTime < 0){
            this._validTime = AI_PROCRESS_CHECK_TIMEOUT * this._timeScale;
            //如果n秒内，战斗不变，回合数不改，执行队列数不变，则认定为卡主
            let tmp = `${this.world.uuid}_${this.world.round}_${this.world.doList.length}`
            // console.log("tmp != this._validStr", tmp, this._validStr)
            // if(tmp  == this._validStr){
            //     console.log("tmp != this._validStr!!!!!!!!!!", tmp, this._validStr)
            // }
            this._battleValid = (tmp != this._validStr)
            this._validStr = tmp;
        }
    }

    public get battleValid(): boolean{
        return this._battleValid
    }

    protected update(dt: number): void {
        
        dt *= this._timeScale;
        this._torchDt += dt;
        this._checkTime -= dt

        if(!this.world.isEnd && this._checkValid){
            this.checkVaild(dt)
        }
        
        try{
            if(this._auto){
                //自动射击
                this.torchAttack();
            }
            if(this.world.isEnd || !this._runing){
                return 
            }

            if(this._checkTime < -AI_PROCRESS_TIME * this._timeScale){
                let passTime = - this._checkTime;
                this._checkTime = 0
                BattleAI._updateFun(this.world, passTime);
            }

            
        }catch(e){
            console.log("错误", e);
        }
    }
}