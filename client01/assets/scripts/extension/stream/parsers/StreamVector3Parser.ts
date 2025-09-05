/**
 * @description: 
 * @author: Zeros
 */

import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamVector3Parser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Vector3);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        let vector3 = new cc.Vec3();
        vector3.x = reader.readNumber();
        vector3.y = reader.readNumber();
        vector3.z = reader.readNumber();
        return vector3;
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        let vector3 = vo as cc.Vec3;
        //写入值
        writer.writeNumber(vector3.x);
        writer.writeNumber(vector3.y);
        writer.writeNumber(vector3.z);
    }
}