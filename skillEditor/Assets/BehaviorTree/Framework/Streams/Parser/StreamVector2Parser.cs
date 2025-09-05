using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamVector2Parser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.Vector2Code);

        //写入值
        Vector2 value = (Vector2)info.GetValue(vo);
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        Vector2 value = new Vector3(float.Parse(xStr), float.Parse(yStr));

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Vector2 Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        Vector2 value = (Vector2)vo;
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
    }


    public object GetValue(BinaryReader reader)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        Vector2 value = new Vector3(float.Parse(xStr), float.Parse(yStr));
        return value;
    }
}