import { List } from "../../../extension/basecore/List";
import { SBattleRound_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { BattleResVo } from "./res/BattleResVo";

const max_num = 10000
export class BattleRoundVo { 

    //回合数
    public roundNum !:number;
    
    // 序列
    public index !:number;

    // 一回合res总数
    public resNum !:number;
    
    // 目标作用效果
    public roundRes ?:List<BattleResVo>;
    
    // 回合清算作用目标效果
    public afterBattleRes ?:List<BattleResVo>;
    
    // 回合开始前目标作用效果
    public beforeBattleRes ?:List<BattleResVo>;

    constructor(round: SBattleRound_BattleDef_S2C, uuid: string){
        this.roundNum = round.roundNum || 0;
        this.index = round.index || 0;
        this.resNum = round.resNum || 0;

        let id = 1;

        if(round.beforeBattleRes && round.beforeBattleRes.length > 0){
            this.beforeBattleRes = new List<BattleResVo>();
            for (let i = 0; i < round.beforeBattleRes.length; i++) {
                this.beforeBattleRes.add(new BattleResVo( round.beforeBattleRes.get(i), this.roundNum * max_num + (id++), uuid));
            }
        }
        
        if(round.roundRes && round.roundRes.length > 0){
            this.roundRes = new List<BattleResVo>();
            for (let i = 0; i < round.roundRes.length; i++) {
                this.roundRes.add(new BattleResVo( round.roundRes.get(i), this.roundNum * max_num + (id++), uuid));
            }
        }

        if(round.afterBattleRes && round.afterBattleRes.length > 0){
            this.afterBattleRes = new List<BattleResVo>();
            for (let i = 0; i < round.afterBattleRes.length; i++) {
                this.afterBattleRes.add(new BattleResVo( round.afterBattleRes.get(i), this.roundNum * max_num + (id++), uuid));
            }
        }
    }
}