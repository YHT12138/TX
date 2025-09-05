using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamVector2IntParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.Vector2IntCode);

        //写入值
        Vector2Int value = (Vector2Int)info.GetValue(vo);
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        Vector2 value = new Vector3(int.Parse(xStr), int.Parse(yStr));

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Vector2Int Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        Vector2Int value = (Vector2Int)vo;
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
    }


    public object GetValue(BinaryReader reader)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        Vector2 value = new Vector3(int.Parse(xStr), int.Parse(yStr));
        return value;
    }
}