import { HeroLO } from "../../../config/HeroLO";
import { LogMgr } from "../../../extension/log/LogMgr";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";

/**
 * 英雄数据类型
 * @export
 * @class HeroVo
 * @implements {IEntityData}
 */
export class HeroVo implements IEntityData
{
    private _num : number = 1;
    private _config !:HeroLO;
    private _uuid: string =  "";
    private _type: EEntityType_Common_Enum = EEntityType_Common_Enum.EEntityTypeHero;
    private _originData !: Hero_GameDef_S2C;

    constructor( s2c ?: Hero_GameDef_S2C){
        if(s2c){
            let cfg = HeroLO.get(s2c.code || 0);
            if(!cfg){
                LogMgr.logWarning("英雄配置不存在: code: "+ s2c.code );
                cfg = HeroLO.get(0) as HeroLO; //必然存在
            }
            this._config  = cfg;
            this._uuid = s2c.uuid || "";
            this._originData = s2c;
        }
    }
    public get code():number
    {
        return this._config?.code;
    }
    public get num():number
    {
        return this._num;
    }

    /**
     * @description: 配置信息
     */
    public get config():HeroLO
    {
        return this._config;
    }

    public get type():number{
        return this._type;
    }

    public get uuid():string{
        return this._uuid;
    }

    public get data(): Hero_GameDef_S2C{
        return this._originData;
    }
}