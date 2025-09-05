/**
 * @description: 
 * @author: Zeros
 */
import { IStreamParser } from "./IStreamParser";
import { BinaryWriter } from "../buffer/BinaryWriter";
import { StreamFieldType } from "../types/StreamFieldType";
import { StreamMgr } from "../StreamMgr";
import { Dictionary } from "../../basecore/Dictionary";
import { BinaryReader } from "../buffer/BinaryReader";
import { ClassUtils } from "../../utils/ClassUtils";

export class StreamDictionaryParser implements IStreamParser
{
    public write(writer:BinaryWriter, vo:object)
    {
        //写入值类型
        writer.writeByte(StreamFieldType.Dictionary);
        //写入值
        this.writeToMap(writer, vo);
    }


    public read(reader:BinaryReader):any
    {
        //读取长度
        let len = reader.readInt();
        //读取key类型
        let keyType = reader.readString();
        //读取value类型
        let valueType = reader.readString();

        let dic = new Dictionary<any, unknown>();

        if (len > 0)
        {
            //读内容长度
            let contentLen = reader.readInt();

            //获取解析器
            let keyParser = StreamMgr.Ins.getParserFromClassName(keyType);
            let valueParser = StreamMgr.Ins.getParserFromClassName(valueType);

            if (keyParser == null || valueParser == null)
            {
                //找不到对应的解释器，舍弃数据
                reader.offset += contentLen;
                return null;
            }

            for (let i = 0; i < len; i++)
            {
                //读取key
                let key = keyParser.read(reader);
                //读取是否有值的标记
                let hasValue = reader.readBoolean();
                if (hasValue)
                {
                    let value = valueParser.read(reader);
                    dic.add(key, value);
                    continue;
                }
                
                dic.add(key, null);
            }
        }

        return dic;
    }
    
    public writeToMap(writer:BinaryWriter, vo:object)
    {
        let dic = vo as Dictionary<any, unknown>;

        if (dic.length <= 0)
        {
            //写入长度
            writer.writeInt(0);
            //写入未知类型
            writer.writeString("unknown");
            //写入未知类型
            writer.writeString("unknown");
            return;
        }

        let anyKey = dic.getAnyValidkey();
        let anyValue = dic.getAnyValidValue();
        if (anyKey == null || anyValue == null)
        {
            //没有任何有效值，写入长度0
            writer.writeInt(0);
            //写入未知类型
            writer.writeString("unknown");
            //写入未知类型
            writer.writeString("unknown");
            return;
        }
        
        //获取key类型
        let keyType = ClassUtils.getClassName(anyKey);
        //获取value类型
        let valueType = ClassUtils.getClassName(anyValue);

        //临时字节流
        let subWriter = new BinaryWriter();

        let keyParser = StreamMgr.Ins.getParserFromClassName(keyType);
        let valueParser = StreamMgr.Ins.getParserFromClassName(valueType);

        if(!keyParser || !valueParser){
            throw new Error(i18n`解析器错误 keyType:${keyType} valueType${valueType}`)
        }

        let realLen = 0;
        for (let i = 0; i < dic.length; i++)
        {
            let key = dic.getKeyByIndex(i);
            let value = dic.getValueByIndex(i);

            if (key == null)
                continue;
            
            //修正真实长度
            realLen++;
            //写入key的值内容
            keyParser.writeToMap(subWriter, key);

            if (value == null)
            {
                //写入空值标记
                subWriter.writeBoolean(false);
                continue;
            }

            //写入有内容的标记
            subWriter.writeBoolean(true);
            //写入value的值内容
            valueParser.writeToMap(subWriter, value);
        }

        //写入实际长度
        writer.writeInt(realLen);
        //写入key类型
        writer.writeString(keyType);
        //写入value类型
        writer.writeString(valueType);

        //写入内容长度
        writer.writeInt(subWriter.length);
        //写入实际内容
        writer.writeBinary(subWriter);
    }
}