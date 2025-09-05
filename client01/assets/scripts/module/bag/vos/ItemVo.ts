/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-14 12:03:43
 */
import { Item_Bag_S2C } from "../../../proxy/proto/BagProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";;

/**
 * 道具数据类型
 * @export
 * @class ItemVo
 * @implements {IEntityData}
 */
export class ItemVo implements IEntityData
{
    private _num : number = 0;
    private _code: number = 0;
    private _dt: number = 0;
    private _type: EEntityType_Common_Enum = EEntityType_Common_Enum.EEntityTypeItem;
    private _uuid: string = "";s
    
    constructor( s2c ?: Item_Bag_S2C | SReward_GameDef_S2C){
        if(s2c){
            this._code = s2c.code;
            this._num = s2c.num || 0;
            this._dt = s2c.expiredDt || 0;
        }
        this._uuid = `${this._code}_${this._dt}`
    }

    /**
     * @description: 更新数量
     * @param fix 当前数量+fix
     */
    fixNumber(fix:number)
    {
        this._num += fix;
    }

    /**
     * @description: 道具id
     */
    get code():number
    {
        return this._code;
    }

    /**
     * @description: 道具数量
     */
    get num():number
    {
        return this._num;
    }

    get expiredDt():number
    {
        return this._dt;
    }

    get type():number{
        return this._type;
    }

    get uuid() : string{
        return this._uuid;
    }
}