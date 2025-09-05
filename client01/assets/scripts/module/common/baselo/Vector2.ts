import { Json } from "../../../extension/basecore/Json";
import { BinaryReader } from "../../../extension/stream/buffer/BinaryReader";

/**
 * @description: 
 * @author: Zeros
 */
export class Vector2 {
    
    private _x:number = 0;
    private _y:number = 0;

    public constructor(x:number = 0, y:number = 0) {
        this._x = x;
        this._y = y;
    }

    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
     public static parserData(buffer:BinaryReader):Vector2 {
        let vector = new Vector2();
        let dataStr = buffer.readString();
        if (dataStr == null || dataStr.length <= 0) {
            return vector;
        }

        let data = Json.parse(dataStr) as Array<number>;
        if (data.length != 2) {
            return vector;
        }

        vector.set(data[0], data[1]);
        return vector;
    }

    public get x():number {
        return this._x;
    }
    public set x(value:number) {
        this._x = value;
    }

    public get y():number {
        return this._y;
    }
    public set y(value:number) {
        this._y = value;
    }

    public set(x:number, y:number) {
        this.x = x;
        this.y = y;
    }

    public clone():Vector2 {
        return new Vector2(this.x, this.y);
    }

    public toVec2():cc.Vec2 {
        return cc.v2(this.x, this.y);
    }

    public toVec3():cc.Vec3 {
        return cc.v3(this.x, this.y, 0);
    }
}