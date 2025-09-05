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

export class StreamArrayParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Array);
        //写入值
        this.writeToMap(writer, vo);
    }

    public read(reader:BinaryReader):any
    {
        //读取列表长度
        let len = reader.readInt();
        //读取类型
        let valueType = reader.readString();

        let list = [];
        if (len > 0)
        {
            //读内容长度
            let contentLen = reader.readInt();

            //获取解析器
            let parser = StreamMgr.Ins.getParserFromClassName(valueType);
            if (parser == undefined)
            {
                //找不到对应的解释器，舍弃数据
                reader.offset += contentLen;
                return null;
            }

            for (let i = 0; i < len; i++)
            {
                //读有效值标记
                let isValid = reader.readBoolean();
                if (isValid)
                {
                    //写入数据
                    let value = parser.read(reader);
                    list.push(value);
                    continue;
                }

                list.push(null);
            }
        }

        return list;
    }

    public writeToMap(writer:BinaryWriter, vo:object)
    {
        let list = vo as Array<unknown>;
        if (list.length <= 0)
        {
            //写入列表长度
            writer.writeInt(0);
            //写入未知类型
            writer.writeString("unknown");
            return;
        }

        let anyValue = this.getAnyValidValue(list);
        if (anyValue == null)
        {
            //没有任何有效值，写入长度0
            writer.writeInt(0);
            //写入未知类型
            writer.writeString("unknown");
            return;
        }

        //写入实际长度
        writer.writeInt(list.length);

        //获取value类型
        let valueType = ClassUtils.getClassName(anyValue);
        //写入value类型
        writer.writeString(valueType);

        //临时字节流
        let subWriter = new BinaryWriter();

        let parser = StreamMgr.Ins.getParserFromClassName(valueType);
        if(!parser){
            throw new Error(i18n`解析器错误 valueType${valueType}`)
        }

        for (let i = 0; i < list.length; i++)
        {
            let value = list[i];
            if (value == null)
            {
                //写入值为空的标记
                subWriter.writeBoolean(false);
                continue;
            }

            //写入值不为空的标记
            subWriter.writeBoolean(true);
            parser.writeToMap(subWriter, value)
        }

        //写入内容长度
        writer.writeInt(subWriter.length);
        //写入具体内容
        writer.writeBinary(subWriter);
    }

    /**
     * @description: 获取任意一个不为空的值
     */    
    private getAnyValidValue(arr:unknown[]): any {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] != null)
                return arr[i];
        }

        return undefined;
    }
}