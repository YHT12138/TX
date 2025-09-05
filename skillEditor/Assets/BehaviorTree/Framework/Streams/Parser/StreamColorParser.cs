using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamColorParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.ColorCode);

        //写入值
        Color value = (Color)info.GetValue(vo);
        writer.Write(value.r);
        writer.Write(value.g);
        writer.Write(value.b);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        Color value = new Color(reader.ReadSingle(), reader.ReadSingle(), reader.ReadSingle());

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Color Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        Color value = (Color)vo;
        writer.Write(value.r);
        writer.Write(value.g);
        writer.Write(value.b);
    }


    public object GetValue(BinaryReader reader)
    {
        Color value = new Color(reader.ReadSingle(), reader.ReadSingle(), reader.ReadSingle());
        return value;
    }
}