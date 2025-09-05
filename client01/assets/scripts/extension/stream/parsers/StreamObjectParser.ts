/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { StreamMgr } from "../StreamMgr";
import { BinaryReader } from "../buffer/BinaryReader";
import { ClassUtils } from "../../utils/ClassUtils";
import { LogMgr } from "../../log/LogMgr";

export class StreamObjectParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Object);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        //读类名
        let clsName = reader.readString();
        //读内容长度
        let len = reader.readInt();
        //创建数据实例
        let vo = ClassUtils.getIns(clsName);
        if (vo == null || len <= 0) {
            //无法找到对应的数据，舍弃数据内容
            LogMgr.logWarning(`解析数据时找不到对应的类:[${clsName}]，舍弃数据`);
            reader.offset += len;
            return null;
        }

        //读属性长度
        let proLen = reader.readInt();

        for (let i = 0; i < proLen; i++)
        {
            //读属性名
            let proName = reader.readString();
            //读有效值标记
            let isValid = reader.readBoolean();
            if (!isValid)
            {
                continue;
            }

            //读值类型
            let valueType = reader.readByte();
            //获取解析器
            let parser = StreamMgr.Ins.getParser(valueType);
            let value = parser.read(reader);
            vo[proName] = value;
        }

        return vo;
    }


    public writeToMap(writer:BinaryWriter, vo:any)
    {
        //写入对象的类名
        let clsName = ClassUtils.getClassName(vo);
        writer.writeString(clsName);

        //临时字节流
        let subWriter:BinaryWriter = new BinaryWriter();

        //写属性长度
        let fieldNames = Object.getOwnPropertyNames(vo);
        subWriter.writeInt(fieldNames.length);
        
        for (let i = 0; i < fieldNames.length; i++)
        {
            let proName = fieldNames[i];
            let value = vo[proName];
            //写入属性名
            subWriter.writeString(proName);
            
            if (value == null)
            {
                //写入值为空的标记
                subWriter.writeBoolean(false);
                continue;
            }

            //写入值不为空的标记
            subWriter.writeBoolean(true);
            //获取值类型
            let valueType = ClassUtils.getClassName(value);
            
            //获取值解析器
            let parser = StreamMgr.Ins.getParserFromClassName(valueType);
            if (parser != null)
            {
                //由解析器写入值内容
                parser.write(subWriter, value);
            }
        }

        //写入内容长度
        writer.writeInt(subWriter.length);
        //写入具体内容
        writer.writeBinary(subWriter);
    }
}