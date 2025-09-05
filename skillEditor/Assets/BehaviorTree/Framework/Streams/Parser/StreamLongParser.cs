using System;
using System.IO;
using System.Reflection;

public class StreamLongParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.LongCode);

        //写入值
        long value = (long)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        long value = reader.ReadInt64();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Long Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        long value = (long)vo;
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadInt64();
    }
}