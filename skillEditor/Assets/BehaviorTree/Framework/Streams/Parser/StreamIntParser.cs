using System;
using System.IO;
using System.Reflection;

public class StreamIntParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.IntCode);
        
        //写入值
        int value = (int)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        int value = reader.ReadInt32();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Int Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        int value = (int)vo;
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadInt32();
    }
}