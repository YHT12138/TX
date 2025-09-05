/**
 * @description: 
 * @author: Zeros
 */
import { BinaryWriter } from "../buffer/BinaryWriter";
import { LogMgr } from "../../log/LogMgr";
import { StreamMgr } from "../StreamMgr";
import { BinaryReader } from "../buffer/BinaryReader";
import { ClassUtils } from "../../utils/ClassUtils";

/**
 * @description: 
 * @author: Zeros
 */
export class StreamRootVoParser
{
    public write(writer:BinaryWriter, vo:any)
    {
        if (vo == null)
            return;

        //写入对象的类名
        let clsName = ClassUtils.getClassName(vo);
        writer.writeString(clsName);
        
        //写属性长度
        let fieldNames = Object.getOwnPropertyNames(vo);
        writer.writeInt(fieldNames.length);

        for (let i = 0; i < fieldNames.length; i++)
        {
            let name = fieldNames[i];
            let value = vo[name];
            //写入属性名
            writer.writeString(name);


            if (value == null)
            {
                //写入值为空的标记
                writer.writeBoolean(false);
                continue;
            }

            //写入值不为空的标记
            writer.writeBoolean(true);
            //获取值类型
            let valueType = ClassUtils.getClassName(value);
            
            //获取值解析器
            let parser = StreamMgr.Ins.getParserFromClassName(valueType);
            if (parser != null)
            {
                //由解析器写入值内容
                parser.write(writer, value);
            }
        }
    }

    public read(reader:BinaryReader):any
    {
        //读类名
        let clsName = reader.readString();
        //读属性长度
        let len = reader.readInt();

        let vo = ClassUtils.getIns(clsName);

        for (let i = 0; i < len; i++)
        {
            //读属性名
            let proName = reader.readString();
            //读有效值标记
            let isValid = reader.readBoolean();
            if (!isValid)
            {
                continue;
            }

            //读属性类型
            let valueType = reader.readByte();
            //获取解析器
            let parser = StreamMgr.Ins.getParser(valueType);
            //解析值
            let value = parser.read(reader);
            vo[proName] = value;
        }

        return vo;
    }
    
}