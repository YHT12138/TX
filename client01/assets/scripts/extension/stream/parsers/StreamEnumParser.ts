/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamEnumParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Enum);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        reader.readString();
        return reader.readInt();
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        //为了兼容C#，写入一个未知枚举名
        writer.writeString("unknown")
        //写入值
        writer.writeInt(Math.floor(Number(vo)));
    }
}