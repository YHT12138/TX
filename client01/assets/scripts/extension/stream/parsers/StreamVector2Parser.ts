/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamVector2Parser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Vector2);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        let vector2 = new cc.Vec2();
        vector2.x = reader.readNumber();
        vector2.y = reader.readNumber();
        return vector2;
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        let vector2 = vo as cc.Vec2;
        //写入值
        writer.writeNumber(vector2.x);
        writer.writeNumber(vector2.y);
    }
}