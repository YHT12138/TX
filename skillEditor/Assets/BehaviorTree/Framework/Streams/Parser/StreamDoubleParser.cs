using System;
using System.IO;
using System.Reflection;

public class StreamDoubleParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.DoubleCode);

        //写入值
        double value = (double)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        double value = reader.ReadDouble();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Double Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        double value = (double)vo;
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadDouble();
    }
}