using System;
using System.IO;
using System.Reflection;

public class StreamByteParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.ByteCode);

        //写入值
        byte value = (byte)info.GetValue(vo);
        writer.Write(value);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        byte value = reader.ReadByte();

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Byte Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        byte value = (byte)vo;
        writer.Write(value);
    }


    public object GetValue(BinaryReader reader)
    {
        return reader.ReadByte();
    }
}