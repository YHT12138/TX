import { BinaryReader } from "../../../../extension/stream/buffer/BinaryReader";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { IEntityData } from "../base/IEntityData";

/**
 * 实体配置
 * @export
 * @class EntityLO
 */
export class EntityLO implements IEntityData {
    private _type: EEntityType_Common_Enum = 0;
    private _code: number = 0;
    private _num: number = 0;
    
    constructor(type:EEntityType_Common_Enum, code: number, num : number){
        this._type = type;
        this._code = code;
        this._num = num;
    }

    /**
     * @description: 类型
     */
    public get type(): EEntityType_Common_Enum {
        return this._type;
    }

    /**
     * @description: code
     */
    public get code(): number {
        return this._code;
    }

    /**
     * @description: 数量
     */
    public get num(): number {
        return this._num;
    }

    /**
     * @description: 修正数量
     */
    public addNum(num: number){
        this._num += num;
    }

    /**
     * @description: 解析数据
     * @param dataStr 读取器
     */
    public static parseData(arr:Array<number>): EntityLO {
        if (arr == null || arr.length != 3)
            return null;

        return  new EntityLO(arr[0], arr[1], arr[2]);
    }
}