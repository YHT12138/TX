using System;
using System.IO;
using System.Reflection;

public class StreamSByteParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.SByteCode);

        //写入值
        sbyte value = (sbyte)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        sbyte value = reader.ReadSByte();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read SByte Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        sbyte value = (sbyte)vo;
        writer.Write(value);
    }

    public object GetValue(BinaryReader reader)
    {
        return reader.ReadSByte();
    }
}