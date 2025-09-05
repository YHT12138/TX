using System;
using System.IO;
using System.Reflection;

public class StreamDateTimeParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.DateTimeCode);

        //写入值
        DateTime value = (DateTime)info.GetValue(vo);
        writer.Write(value.ToBinary());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        DateTime value = DateTime.FromBinary(reader.ReadInt64());

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read DateTime Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        DateTime value = (DateTime)vo;
        writer.Write(value.ToBinary());
    }

    public object GetValue(BinaryReader reader)
    {
        return DateTime.FromBinary(reader.ReadInt64()); ;
    }
}