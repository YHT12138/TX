/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { BinaryReader } from "../buffer/BinaryReader";

export class StreamNumberParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Number);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        return reader.readNumber();
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        //写入值
        writer.writeNumber(Number(vo));
    }
}