using System;
using System.IO;
using System.Reflection;

public class StreamArrayParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入属性类型
        writer.Write(StreamFieldType.ArrayCode);
        //写内容
        Write(writer, info.GetValue(vo));
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        if (info == null)
        {
            //原有对象的这个属性不存在了，读取原数据长度，舍弃数据
            long contextLen = reader.ReadInt64();
            reader.BaseStream.Position += contextLen;
            this.LogWarning("FieldInfo Is Missing. Possible Lose Data.");
            return;
        }

        Array arr = GetValue(reader) as Array;

        try
        {
            info.SetValue(vo, arr);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(),"Read Array Error");
        }
        
    }

    /// <summary>
    /// 写入值，数组/列表/字典专用
    /// </summary>
    /// <param Name="writer"></param>
    /// <param Name="vo"></param>
    public void Write(BinaryWriter writer, object vo)
    {
        //获取子对象
        Array arr = (Array)vo;

        if (arr == null)
        {
            //空对象写入0长度
            writer.Write((long)0);
            return;
        }

        //创建一个存储对象的写入器
        MemoryStream stream = new MemoryStream();
        BinaryWriter subWriter = new BinaryWriter(stream);

        //元素的类型
        Type elmType = arr.GetType().GetElementType();

        //写入数组类型
        subWriter.Write(elmType.FullName);

        //写入数组长度
        subWriter.Write(arr.Length);

        //获取对应的类型解析器
        IStreamParser parser = StreamManager.Instance.GetParser(elmType);

        int len = arr.Length;
        for (int i = 0; i < len; i++)
        {
            //写入值
            parser.Write(subWriter, arr.GetValue(i));
        }

        //写入长度内容
        writer.Write(stream.Length);

        if (stream.Length > 0)
        {
            //写入内容
            byte[] objContext = new byte[stream.Length];
            stream.Position = 0;
            stream.Read(objContext, 0, (int)stream.Length);
            writer.Write(objContext);
        }

        //处理流
        subWriter.Flush();
        subWriter.Close();
    }

    /// <summary>
    /// 读取值，数组/列表/字典专用
    /// </summary>
    /// <param Name="reader"></param>
    /// <param Name="type"></param>
    /// <returns></returns>
    public object GetValue(BinaryReader reader)
    {
        //读这个对象的内容长度
        long contextLen = reader.ReadInt64();
        if (contextLen <= 0)
        {
            //空对象，不处理
            return null;
        }

        //读取元素的类型
        string elmTypeStr = reader.ReadString();
        Type elmType = Type.GetType(elmTypeStr);
        if (elmType == null)
        {
            //原有对象不存在了，舍弃数据
            reader.BaseStream.Position += contextLen;
            this.LogWarning("Type Is Missing. Possible Lose Data.");
            return null;
        }

        //读取数组长度
        int len = reader.ReadInt32();
        //创建对应类型的数组
        Array arr = Array.CreateInstance(elmType, len);

        //获取对应的类型解析器
        IStreamParser parser = StreamManager.Instance.GetParser(elmType);

        for (int i = 0; i < len; i++)
        {
            //内容写入数组
            object value = parser.GetValue(reader);
            arr.SetValue(value, i);
        }

        return arr;
    }
}