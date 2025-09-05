/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamColor implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Color);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        let color = new cc.Color();
        color.r = reader.readNumber();
        color.g = reader.readNumber();
        color.b = reader.readNumber();
        return color;
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        let color = vo as cc.Color;
        //写入值
        writer.writeNumber(color.r);
        writer.writeNumber(color.g);
        writer.writeNumber(color.b);
    }
}