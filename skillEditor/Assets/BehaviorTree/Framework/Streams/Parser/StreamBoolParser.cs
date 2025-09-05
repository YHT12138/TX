using System;
using System.IO;
using System.Reflection;

public class StreamBoolParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.BoolCode);

        //写入值
        bool value = (bool)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        bool value = reader.ReadBoolean();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Bool Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        bool value = (bool)vo;
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadBoolean();
    }
}