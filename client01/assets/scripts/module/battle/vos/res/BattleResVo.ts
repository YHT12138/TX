/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:30:45
 */
import { SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";
import { BattleResTypes } from "../../types/BattleResTypes";
import { BattleUserCmdVo } from "../BattleUserCmdVo";
import { BattleBaseResVo } from "./BattleBaseResVo";
import { BattleSkillResVo } from "./BattleSkillResVo";
import { BattleUserCmdResVo } from "./BattleUserCmdResVo";
/**
 * 结算一个效果，服务器是合一起给过来的，这边先进行逻辑上的拆分
 * 由于行为树是复用数据节点的，于是数据提供通用接口
 * chenxia
 * @export
 * @class BattleCommonResVo
 */

export class BattleResVo {

    public resType: BattleResTypes = BattleResTypes.Unknown;

    public baseResVo !: BattleBaseResVo;

    public skillResVo ?: BattleSkillResVo;

    public cmdVo ?: BattleUserCmdResVo;

    private _idxID: number;

    public isSham: boolean = false;

    public isEventRes: boolean = false;

    public battleUUID: string = ""

    constructor(res ?: SBattleRes_BattleDef_S2C, idxID: number = 0, uuid: string = ""){
        if(res){
            this.baseResVo = new BattleBaseResVo(res);
            if(res.skillId && res.skillId > 0){
                //技能
                this.resType = BattleResTypes.Skill;
                this.skillResVo = new BattleSkillResVo(res);
            }else{
                if(res.buffAccount){
                    this.resType = BattleResTypes.Buff;
                }else{
                    this.resType = BattleResTypes.Unknown;
                }
            }
        }
        this._idxID = idxID;
        this.battleUUID = uuid;
        this.isSham = false;
    }

    public get skillId(): number{
        return this.skillResVo?.skillId || 0;
    }

    public get effectId(): number{
        return this.skillResVo?.effectId || 0;
    }

    public get sourceId(): number{
        return this.skillResVo?.sourceId || 0;
    }

    public get entityId(): number{
        return this.baseResVo.entityId;
    }

    public get idxID(): number{
        return this._idxID;
    }

    public clone() : BattleResVo{
        let newVo = new BattleResVo( undefined, this._idxID);
        newVo.resType = this.resType;
        newVo.battleUUID = this.battleUUID;
        newVo.baseResVo = this.baseResVo.clone();
        if(this.skillResVo){
            newVo.skillResVo = this.skillResVo.clone();
        }
        if(this.cmdVo){
            newVo.cmdVo = this.cmdVo.clone();
        }
        newVo.isSham = this.isSham;
        return newVo;
    }

    public toString():string{
        let ret = ""
        switch(this.resType){
            case BattleResTypes.Skill:
            case BattleResTypes.SkillAI:{
                ret = i18n`【${this.sourceId}】对【${this.entityId}】使用技能【${this.skillResVo.skillId}】的效果【${this.skillResVo.effectId}】造成了${this.baseResVo.toString()}`;
                break;
            }default:{
                ret = i18n`【${this.entityId}】造成了${this.baseResVo.toString()}`;
                break;
            }
        }
        return ret;
    }

}