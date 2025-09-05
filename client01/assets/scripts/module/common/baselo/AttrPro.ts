import { ATTR_CONFIG } from "../../../core/constant/ClientEnum";
import { Json } from "../../../extension/basecore/Json";
import { BinaryReader } from "../../../extension/stream/buffer/BinaryReader";

/**
 * @description: 单个属性配置对象
 * @author: Zeros
 */
export class AttrPro {
    
    private _type:number;
    private _value:number;

    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
    public static parserData(buffer:BinaryReader):AttrPro {
        let dataStr = buffer.readString();
        if (dataStr == null || dataStr.length <= 0) {
            return null;
        }

        let data = Json.parse(dataStr) as Array<number>;
        if (data.length != 2) {
            return null;
        }

        let pro = new AttrPro();
        return pro.init(data[0], data[1]);
    }

    /**
     * @description: 初始化
     * @param {number} type
     * @param {number} value
     */
    public init(type:number, value:number):AttrPro {
        this._type = type;
        this._value = value;
        return this;
    }

    /**
     * @description: 属性定义
     */
    public get type():number {
        return this._type;
    }

    /**
     * @description: 属性名
     */
    public get proName():string {
        return i18n(ATTR_CONFIG[this._type]?.name ?? "key error");
    }

    public get icon():string {
        return ATTR_CONFIG[this._type]?.icon ?? null;
    }

    public get icon2():string {
        return ATTR_CONFIG[this._type]?.icon2 ?? null;
    }

    public get specialIcon():string {
        return ATTR_CONFIG[this._type]?.specialIcon ?? null;
    }

    /**
     * @description: 属性值
     */    
    public get value():number {
        return this._value;
    }
}