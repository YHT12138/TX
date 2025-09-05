import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleUserCmdVo } from "./vos/BattleUserCmdVo";

//用户输入
@RefClass
export class BattleUserCmdMgr {

    private static _ins: BattleUserCmdMgr;

    // private _cmdLst : BattleUserCmdVo[];
    private _cache : {} //string, BattleUserCmdVo[]

    /**
     * static Instance:BattleUserCmdMgr
     */
    public static get Ins(): BattleUserCmdMgr {
        if (this._ins == null) {
            this._ins = new BattleUserCmdMgr();
            this._ins.init();
        }
        return this._ins;
    }

    private init(){
        this._cache = {};
    }

    public push(battleType: EBattleType_Battle_Enum, vo:BattleUserCmdVo){
        if(!this._cache[battleType]){
            this._cache[battleType] = []
        }
        this._cache[battleType].push(vo);
    }

    public shift(battleType: EBattleType_Battle_Enum): BattleUserCmdVo{

        if(this._cache[battleType]){
            return this._cache[battleType].shift();
        }
    }

    public getCmdList(battleType: EBattleType_Battle_Enum){
        return this._cache[battleType]  || []
    }

    public clear(battleType: EBattleType_Battle_Enum){
        if(this._cache[battleType])
            this._cache[battleType].length = 0;
    }
}