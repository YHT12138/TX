import { SkillVo } from "../../../../core/behavior_tree/BehaviorGloableDef";
import { ConfigMgr } from "../../../../core/manager/ConfigMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IBattleAgency } from "../../component/IBattleAgency";
import { BattleWinWay } from "../../define/BattleClientDef";
import { BattleResVo } from "../../vos/res/BattleResVo";
import { BattleAIDoingSkillInfo } from "./BattleAIDoingSkillInfo";
import { BattleAIEntityData } from "./BattleAIEntityData";


@RefClass
export class BattleAIWorldData
{
    public agency: IBattleAgency;
    public checkResult: boolean = false;
    public uuid: string = "";

    //配置数据
    public winWay: BattleWinWay = BattleWinWay.Normal;
    public mulDamageConfig: {} = {}//多段伤害数据
    public maxRound: number = ConfigMgr.getConstValue("BattleRound") as number;

    //单位数据
    public entites : Dictionary<number, BattleAIEntityData> = new Dictionary<number, BattleAIEntityData>();
    
    //运行时数据
    public round: number = 1;
    public isEnd: boolean = false;
    public time: number = 0;
    public doList: number[] = [];
    public cmd = [];
    public result: number = 0;
    public willInNextRound: boolean = true;

    public hurtRecord = {}// TODO 临时记录伤害数据
    public lastHurtRecord =  {}// TODO 临时记录伤害数据

    //客户端表现同步，监听
    public waitSkills : Dictionary<string, BattleAIDoingSkillInfo> = new  Dictionary<string, BattleAIDoingSkillInfo>();
    public triggerSkillRes: SkillVo[] = [];
    public triggerCmdRes: SkillVo[] = [];
    public skillDone: {sourceID: number, skillID: number}[] = [];
    public lastTorchCmd : BattleResVo = undefined;

    //AI不执行，但战斗未结束
    public isSleep: boolean = false;
    
    private _globalBuffID: number =0;
    public generateBuffID(): number{
        return this._globalBuffID++;
    }


    public lasSoureid: number = 0;//一定要删
    public lasSkillid: number = 0;//一定要删

    public clear(){
        this.entites.clear();
        //运行时数据
        this.round = 1;
        this._globalBuffID = 0;
        this.isEnd = false;
        this.willInNextRound = true;
        this.hurtRecord = {}
        this.lastHurtRecord = {}
        this.isSleep = false;
        this.uuid = ""
        this.time = 0;
        this.triggerSkillRes.length = 0;
        this.triggerCmdRes.length = 0;
        this.doList.length = 0;
        this.cmd.length = 0;
        this.result = 0;
        this.lasSoureid = 0;
        this.lasSkillid = 0;
        this.waitSkills.clear();
    }
}