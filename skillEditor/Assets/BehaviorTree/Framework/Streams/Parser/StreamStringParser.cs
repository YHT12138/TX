using System;
using System.IO;
using System.Reflection;

public class StreamStringParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        string value = (string)info.GetValue(vo);
        if (string.IsNullOrEmpty(value))
        {
            //写入值标记
            writer.Write(false);
            return;
        }

        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.StringCode);

        //写入值
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string value = reader.ReadString();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read String Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        string value = (string)vo;

        //写入值
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        bool hasValue = reader.ReadBoolean();
        if (hasValue)
        {
            return reader.ReadString();
        }

        return null;
    }
}