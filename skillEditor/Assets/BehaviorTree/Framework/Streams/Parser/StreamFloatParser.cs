using System;
using System.IO;
using System.Reflection;

public class StreamFloatParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.FloatCode);

        //写入值
        float value = (float)info.GetValue(vo);
        writer.Write(value.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string valueStr = reader.ReadString();
        float value = float.Parse(valueStr);

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Float Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        float value = (float)vo;
        writer.Write(value.ToString());
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadSingle();
    }
}