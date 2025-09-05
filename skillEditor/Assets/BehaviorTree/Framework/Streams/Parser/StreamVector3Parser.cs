using System;
using System.IO;
using System.Reflection;
using UnityEngine;

public class StreamVector3Parser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.Vector3Code);

        //写入值
        Vector3 value = (Vector3)info.GetValue(vo);
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
        writer.Write(value.z.ToString());
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        string zStr = reader.ReadString();
        Vector3 value = new Vector3(float.Parse(xStr), float.Parse(yStr), float.Parse(zStr));

        try
        {
            info.SetValue(vo, value);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Vector3 Error");
        }
    }


    public void Write(BinaryWriter writer, object vo)
    {
        //写入值
        Vector3 value = (Vector3)vo;
        writer.Write(value.x.ToString());
        writer.Write(value.y.ToString());
        writer.Write(value.z.ToString());
    }


    public object GetValue(BinaryReader reader)
    {
        string xStr = reader.ReadString();
        string yStr = reader.ReadString();
        string zStr = reader.ReadString();
        Vector3 value = new Vector3(float.Parse(xStr), float.Parse(yStr), float.Parse(zStr));

        return value;
    }
}