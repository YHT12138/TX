using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Reflection;

public class StreamListParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        object value = info.GetValue(vo);
        if (value == null)
        {
            //写入值标记
            writer.Write(false);
            return;
        }
        //写入值标记
        writer.Write(true);

        //写入属性类型
        writer.Write(StreamFieldType.ListCode);
        //写内容
        Write(writer, info.GetValue(vo));
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        IList list = GetValue(reader) as IList;

        if (info == null)
        {
            //属性不存在
            return;
        }

        try
        {
            info.SetValue(vo, list);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read List Error");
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
        IList list = (IList) vo;

        Type type = list.GetType();
        //元素的类型
        Type elmType = type.GetGenericArguments()[0];

        //写入列表长度
        writer.Write(list.Count);

        //写入列表元素类型
        string className = StreamManager.Instance.GetTsClass(elmType.FullName);
        writer.Write(className);


        //创建一个存储对象的写入器
        MemoryStream stream = new MemoryStream();
        BinaryWriter subWriter = new BinaryWriter(stream);

        //获取对应的类型解析器
        IStreamParser parser = StreamManager.Instance.GetParser(elmType);

        for (int i = 0; i < list.Count; i++)
        {
            if (list[i] == null)
            {
                //写入值标记
                subWriter.Write(false);
                continue;
            }

            //写入值标记
            subWriter.Write(true);
            parser.Write(subWriter, list[i]);
        }

        //写入长度内容
        writer.Write((int)stream.Length);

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
    /// <returns></returns>
    public object GetValue(BinaryReader reader)
    {
        //读取列表长度
        int len = reader.ReadInt32();

        //读取元素的类型
        string elmTypeStr = reader.ReadString();

        //读这个对象的内容长度
        int contextLen = reader.ReadInt32();
        

        Type elmType = Type.GetType(elmTypeStr);
        if (elmType == null || contextLen <= 0)
        {
            //当前类型不存在了，舍弃数据
            reader.BaseStream.Position += contextLen;
            this.LogWarning("Type Is Missing. Possible Lose Data.");
            return null;
        }

        //生成列表类型
        Type listType = typeof(List<>).MakeGenericType(elmType);
        //创建List
        IList list = Activator.CreateInstance(listType) as IList;

        if (len > 0)
        {
            //获取对应的类型解析器
            IStreamParser parser = StreamManager.Instance.GetParser(elmType);

            for (int i = 0; i < len; i++)
            {
                //读取值有效标记
                bool isValid = reader.ReadBoolean();
                if (isValid)
                {
                    //内容写入数组
                    object value = parser.GetValue(reader);
                    list.Add(value);
                    continue;
                }

                list.Add(null);
            }
        }

        return list;
    }
}