using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamVector3IntParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.Vector3IntCode);

        //写入值
        Vector3Int value = (Vector3Int)info.GetValue(vo);
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
        writer.Write(value.z.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        string zStr = reader.ReadString();
        Vector3 value = new Vector3(int.Parse(xStr), int.Parse(yStr), int.Parse(zStr));

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Vector3Int Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        Vector3Int value = (Vector3Int)vo;
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
        writer.Write(value.z.ToString());
    }


    public object GetValue(BinaryReader reader)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        string zStr = reader.ReadString();
        Vector3 value = new Vector3(int.Parse(xStr), int.Parse(yStr), int.Parse(zStr));
        return value;
    }
}