import { ConfigMgr } from "../../../core/manager/ConfigMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { SBattleEntity_BattleDef_S2C, SBattleRound_BattleDef_S2C, SBattleTeam_BattleDef_S2C, SEntityResult_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { SBattleResultP_Battle_S2C } from "../../../proxy/proto/BattleProto";
import { SClientReward_GameDef_S2C, SReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleEntityData } from "../data/BattleDataDefine";
import { BattleAIMode, BattlePosConfigType } from "../define/BattleClientDef";
import { BattleRoundVo } from "./BattleRoundVo";

export class BattleVo { 

    //enum.EBattleResult
    public result !:number;

    //enum.EBattleType
    public battleType !:number;

    // 战斗标识, 战报可能分割，分割后的战报只有rounds 不同
    public uuid !:string;

    //透传数据
    public clientKey : number;

    //客户端奖励
    public clientReward?:SClientReward_GameDef_S2C;

    //战斗回合
    public rounds:List<BattleRoundVo>;
    
    // 初始阵营信息
    public teams:List<SBattleTeam_BattleDef_S2C>;

    //战斗总伤害
    public hurt !:number;

    //星数
    public star !:number;

    // 战斗数据汇总
    public entityResults:List<SEntityResult_BattleDef_S2C>;

    //客户端血量数据
    public entityLifeResult: Dictionary<number, number>;
    

    // 以下两个字段都为空 时 使用原来的 clientReward 做显示
    // 普通奖励
    public normalRewards:List<SReward_GameDef_S2C>;

    // 以下两个字段都为空 时 使用原来的 clientReward 做显示
    // 额外奖励
    public extRewards:List<SReward_GameDef_S2C>;

    // 以下两个字段都为空 时 使用原来的 clientReward 做显示  直接胜利，怪物逃跑
    // 怪物逃跑
    public escaped !:boolean;

	// 总回合数
	public totalRound !:number;

    //战报是否完整
    public isValid : boolean  = true;

    //AI开启
    public aiMode: BattleAIMode = BattleAIMode.NONE;

    //AI单位
    public aiEntitys: List<BattleEntityData>;

    //最大回合数
    public maxRound: number = 15;

    //观看玩家ID
    public watchPlayerID: number = 0;

     //通用占位
    public posConfigType: BattlePosConfigType = BattlePosConfigType.Normal;


    //组ID
    public groupId: string = "";

    //武神专用字段
    public resultDraw:boolean=false

    constructor(data: SBattleResultP_Battle_S2C){
        this.result = data.result || 0;
        this.battleType = data.battleType || 0;
        this.clientReward = data.clientReward;
        this.teams = data.teams;
        this.groupId = data.groupId || "";

        //空置处理
        for (let i = 0; i < this.teams.length; i++) {
            let team = this.teams[i];
            if(!team.entities){
                team.entities = new List<SBattleEntity_BattleDef_S2C>();
            }
        }
        this.posConfigType = BattlePosConfigType.Normal;
        this.hurt = data.hurt || 0;
        this.star = data.star || 0;
        this.entityResults = data.entityResults;
        this.normalRewards = data.normalRewards;
        this.extRewards = data.extRewards;
        this.escaped = data.escaped || false;
        this.totalRound = data.battleInfo?.totalRound || 0;

        this.rounds = new List<BattleRoundVo>();
        
        this.uuid = data.battleInfo?.uuid || "escaped"+(new Date().getTime().toString());

        if(data.battleInfo && data.battleInfo.rounds &&data.battleInfo.rounds.length > 0){
            for (let i = 0; i < data.battleInfo.rounds.length; i++) {
                let r = data.battleInfo.rounds.get(i);
                this.rounds.add(new BattleRoundVo(r, this.uuid));
            }
            this.isValid = true;
        }else{
            this.isValid = true;//TODO 暂时不管
        }

        this.clientKey = data.clientKey;
        this.checkDataIntegrity();
        this.aiEntitys = new List<BattleEntityData>();
        this.entityLifeResult = new Dictionary<number, number>();

        this.maxRound = ConfigMgr.getConstValue("BattleRound") as number;

        if(data.battleInfo&&data.battleInfo.resultDraw){
            this.resultDraw=data.battleInfo.resultDraw
        }
        else{
            this.resultDraw=false

        }
    }

    /**
     * 回合完整
     * @type {number}
     * @memberof BattleVo
     */
    dataIntegrityRound : number = 0;

    /**
     * 战报完整性
     * @type {boolean}
     * @memberof BattleVo
     */
    isIntegrity: boolean = false;

    mergeRound(rounds: List<SBattleRound_BattleDef_S2C>){

        for (let i = 0; i < rounds.length; i++) {
            let r =rounds.get(i);
            this.rounds.add(new BattleRoundVo(r, this.uuid));
        }

        this.rounds.sort((a: BattleRoundVo, b : BattleRoundVo)=> {
            if(a.roundNum == b.roundNum){
                return a.index - b.index;
            }else{
                return a.roundNum - b.roundNum;
            }
        })
        this.checkDataIntegrity();
    }

    checkDataIntegrity(){
        let curResSum = 0;
        let curRound = -1;
        for (let i = 0; i < this.rounds.length; i++) {
            const round = this.rounds.get(i);
            if(curRound < 0){
                curRound = round.roundNum;
                curResSum = 0;
            }
            if(curRound == round.roundNum){
                let tmpSum = 0;
                round.beforeBattleRes && ( tmpSum += round.beforeBattleRes.length);
                round.roundRes && ( tmpSum += round.roundRes.length);
                round.afterBattleRes && ( tmpSum += round.afterBattleRes.length);
                if(round.resNum <= curResSum + tmpSum){
                    //回合完整
                    this.dataIntegrityRound = round.roundNum;
                    curRound = -1;
                }else{
                    curResSum += tmpSum;
                }
            }else{
                if(this.dataIntegrityRound != curRound){
                    break;
                }
                curRound = -1;
            }
        }
        this.isIntegrity = this.dataIntegrityRound == this.totalRound
    }

    /* 处理奖励 只处理一次*/
    private _isHandledReward :boolean = false;
    public markHandleRewarded(){
        this._isHandledReward = true;
    }
    public isRewadHanled(){
        return this._isHandledReward;
    }

    reset(){
        
    }

}