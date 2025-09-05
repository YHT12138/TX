using System;
using System.IO;
using System.Reflection;

public class StreamRootVoParser
{

    public void Write(BinaryWriter writer, object obj)
    {
        if (obj == null)
            return;

        //获取对象类型
        Type type = obj.GetType();

        //写入对象的类型
        writer.Write(type.FullName);
        //写入属性长度
        writer.Write(type.GetFields().Length);

        FieldInfo[] fieldInfos = type.GetFields();
        int len = fieldInfos.Length;
        for (int i = 0; i < len; i++)
        {
            FieldInfo info = fieldInfos[i];

            //写入属性名
            writer.Write(info.Name);
            // object value = info.GetValue(obj);
            //
            // if (value == null)
            // {
            //     //
            //     writer.Write(false);
            // }

            //获取对应解析器
            IStreamParser parser = StreamManager.Instance.GetParser(info.FieldType);
            parser.Write(writer, obj, info);
        }
    }


    public object Read(BinaryReader reader)
    {
        //读取类路径并声称对象
        object vo = SystemMgr.Instance.GetInstance(reader.ReadString());
        Type type = vo.GetType();

        //读取属性长度
        int len = reader.ReadInt32();

        for (int i = 0; i < len; i++)
        {
            if (reader.BaseStream.Position >= reader.BaseStream.Length)
                break;

            //读取属性名
            string proName = reader.ReadString();
            //读属性有效标记
            bool isValid = reader.ReadBoolean();
            if (!isValid)
                continue;

            //读取值类型
            byte typeCode = reader.ReadByte();
            //获取对应解析器
            IStreamParser parser = StreamManager.Instance.GetParser(typeCode);
            //读内容
            parser.Read(reader, vo, type.GetField(proName));
        }

        return vo;
    }
}