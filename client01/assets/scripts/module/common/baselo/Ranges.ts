import { Json } from "../../../extension/basecore/Json";
import { BinaryReader } from "../../../extension/stream/buffer/BinaryReader";

/**
 * @description: 
 * @author: Zeros
 */
export class Ranges {
    
    private _min:number = 0;
    private _max:number = 0;

    public constructor(min:number = 0, max:number = 0) {
        this._min = min;
        this._max = max;
    }

    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
     public static parserData(buffer:BinaryReader):Ranges {
        let range = new Ranges();
        let dataStr = buffer.readString();
        if (dataStr == null || dataStr.length <= 0) {
            return range;
        }

        let data = Json.parse(dataStr) as Array<number>;
        if (data.length != 2) {
            return range;
        }

        range.set(data[0], data[1]);
        return range;
    }

    public get min():number {
        return this._min;
    }
    public set min(value:number) {
        this._min = value;
    }

    public get max():number {
        return this._max;
    }
    public set max(value:number) {
        this._max = value;
    }

    public set(min:number, max:number) {
        this.min = min;
        this.max = max;
    }

    public clone():Ranges {
        return new Ranges(this.min, this.max);
    }
}