/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamBooleanParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Boolean);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        return reader.readBoolean();
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        //写入值
        writer.writeBoolean(Boolean(vo));
    }
}