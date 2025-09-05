using System;
using System.IO;
using System.Numerics;
using System.Reflection;

public class StreamBigIntParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.BigIntCode);

        //写入值
        BigInteger value = (BigInteger)info.GetValue(vo);
        writer.Write(value.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string valueStr = reader.ReadString();
        BigInteger value = BigInteger.Parse(valueStr);

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError("Read BigInt Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        BigInteger value = (BigInteger)vo;
        writer.Write(value.ToString());
    }

    public object GetValue(BinaryReader reader)
    {
        string valueStr = reader.ReadString();
        BigInteger value = BigInteger.Parse(valueStr);

        return value;
    }
}