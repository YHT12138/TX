using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamRectIntParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.RectIntCode);

        //写入值
        RectInt value = (RectInt)info.GetValue(vo);
        writer.Write(value.x);
        writer.Write(value.y);
        writer.Write(value.width);
        writer.Write(value.height);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        RectInt value = new RectInt(reader.ReadInt32(), reader.ReadInt32(), reader.ReadInt32(), reader.ReadInt32());

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read RectInt Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        RectInt value = (RectInt)vo;
        writer.Write(value.x);
        writer.Write(value.y);
        writer.Write(value.width);
        writer.Write(value.height);
    }


    public object GetValue(BinaryReader reader)
    {
        RectInt value = new RectInt(reader.ReadInt32(), reader.ReadInt32(), reader.ReadInt32(), reader.ReadInt32());
        return value;
    }
}