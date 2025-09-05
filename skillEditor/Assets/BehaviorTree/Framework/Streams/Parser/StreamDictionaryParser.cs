using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Reflection;

public class StreamDictionaryParser : BaseClass, IStreamParser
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
        writer.Write(StreamFieldType.DictionaryCode);
        //写内容
        Write(writer, info.GetValue(vo));
    }


    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        //读取值的有效标记
        bool isValid = reader.ReadBoolean();
        if (!isValid)
        {
            return;
        }

        IDictionary dic = GetValue(reader) as IDictionary;

        if (info == null)
        {
            //属性不存在
            return;
        }

        try
        {
            info.SetValue(vo, dic);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Dictionary Error");
        }
    }


    /// <summary>
    /// 写入值，数组/列表/字典专用
    /// </summary>
    /// <param Name="writer"></param>
    /// <param Name="vo"></param>
    public void Write(BinaryWriter writer, object vo)
    {
        //原始数据转换为IDictionary
        IDictionary dic = (IDictionary)vo;

        Type type = vo.GetType();

        //元素的Key,Value类型
        Type keyType = type.GetGenericArguments()[0];
        Type valueType = type.GetGenericArguments()[1];


        //创建一个存储对象的写入器
        MemoryStream stream = new MemoryStream();
        BinaryWriter subWriter = new BinaryWriter(stream);

        Array arr = Array.CreateInstance(keyType, dic.Count);
        dic.Keys.CopyTo(arr, 0);

        IStreamParser keyParser = StreamManager.Instance.GetParser(keyType);
        IStreamParser valueParser = StreamManager.Instance.GetParser(valueType);

        int realLen = 0;
        for (int i = 0; i < dic.Count; i++)
        {
            //获取键值对象
            object keyObj = arr.GetValue(i);
            if (keyObj == null)
                continue;

            //修正真实长度
            realLen++;
            //写入键值数据
            keyParser.Write(subWriter, keyObj);

            object value = dic[keyObj];
            if (value == null)
            {
                //写入值标记
                subWriter.Write(false);
                continue;
            }

            //写入值标记
            subWriter.Write(true);
            //写入元素数据
            valueParser.Write(subWriter, dic[keyObj]);
        }

        //写入字典长度
        writer.Write(realLen);
        //写入字典Key类型
        writer.Write(keyType.FullName);
        //写入字典Value类型
        writer.Write(valueType.FullName);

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

        //元素的Key,Value类型
        string keyTypeStr = reader.ReadString();
        string valueTypeStr = reader.ReadString();

        //读这个对象的内容长度
        int contextLen = reader.ReadInt32();

        //元素的Key,Value类型
        Type keyType = Type.GetType(keyTypeStr);
        Type valueType = Type.GetType(valueTypeStr);

        if (keyType == null || valueType == null || contextLen <= 0)
        {
            //当前类型不存在了，舍弃数据
            reader.BaseStream.Position += contextLen;
            this.LogWarning("Type Is Missing. Possible Lose Data.");
            return null;
        }

        //实例化字典
        Type baseDicType = typeof(Dictionary<,>);
        Type dicType = baseDicType.MakeGenericType(keyType, valueType);

        IDictionary dic = Activator.CreateInstance(dicType) as IDictionary;

        if (len > 0)
        {
            IStreamParser keyParser = StreamManager.Instance.GetParser(keyType);
            IStreamParser valueParser = StreamManager.Instance.GetParser(valueType);

            for (int i = 0; i < len; i++)
            {
                object key = keyParser.GetValue(reader);

                //读取值有效标记
                bool isValid = reader.ReadBoolean();
                if (isValid)
                {
                    //内容写入数组
                    object value = valueParser.GetValue(reader);
                    dic.Add(key, value);
                    continue;
                }

                dic.Add(key, null);
            }
        }

        

        return dic;
    }
}