import { Json } from "../../../extension/basecore/Json";
import { BinaryReader } from "../../../extension/stream/buffer/BinaryReader";

/**
 * @description: 
 * @author: Zeros
 */
export class Vector3 {
    
    private _x:number = 0;
    private _y:number = 0;
    private _z:number = 0;

    public constructor(x:number = 0, y:number = 0, z:number = 0) {
        this._x = x;
        this._y = y;
        this._z = z;
    }

    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
     public static parserData(buffer:BinaryReader):Vector3 {
        let vector = new Vector3();
        let dataStr = buffer.readString();
        if (dataStr == null || dataStr.length <= 0) {
            return vector;
        }

        let data = Json.parse(dataStr) as Array<number>;
        if (data.length != 3) {
            return vector;
        }

        vector.set(data[0], data[1], data[2]);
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

    public get z():number {
        return this._z;
    }
    public set z(value:number) {
        this._z = value;
    }

    public set(x:number, y:number, z:number) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    public clone():Vector3 {
        return new Vector3(this.x, this.y, this.z);
    }

    public toVec3():cc.Vec3 {
        return cc.v3(this.x, this.y, this.z);
    }
}