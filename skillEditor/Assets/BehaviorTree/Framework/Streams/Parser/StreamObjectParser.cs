using System;
using System.IO;
using System.Reflection;

public class StreamObjectParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //获取子对象
        object subVo = info.GetValue(vo);

        if (subVo == null)
        {
            //写入值标记
            writer.Write(false);
            return;
        }

        //写入值标记
        writer.Write(true);

        //写入类型解析器
        writer.Write(StreamFieldType.ObjectCode);
        

        Write(writer, subVo);
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        //读取值的有效标记
        object subVo = GetValue(reader);

        if (info == null)
        {
            //属性不存在
            return;
        }

        try
        {
            info.SetValue(vo, subVo);
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Object Error");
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
        Type type = vo.GetType();
        //写对象类型
        writer.Write(type.FullName);

        //创建一个存储子对象的写入器
        MemoryStream objStream = new MemoryStream();
        BinaryWriter subWriter = new BinaryWriter(objStream);
        

        FieldInfo[] fieldInfos = type.GetFields();
        int len = fieldInfos.Length;

        
        //写入属性数量
        subWriter.Write(len);

        for (int i = 0; i < len; i++)
        {
            FieldInfo subInfo = fieldInfos[i];

            //写入属性名
            subWriter.Write(subInfo.Name);

            //获取对应解析器
            IStreamParser parser = StreamManager.Instance.GetParser(subInfo.FieldType);
            parser.Write(subWriter, vo, subInfo);
        }

        //写入长度内容
        writer.Write((int)objStream.Length);
        //写入内容
        byte[] objContext = new byte[objStream.Length];
        objStream.Position = 0;
        objStream.Read(objContext, 0, (int)objStream.Length);
        writer.Write(objContext);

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
        //读取对象类型
        string typeStr = reader.ReadString();
        Type subType = Type.GetType(typeStr);

        //读这个对象的内容长度
        int contextLen = reader.ReadInt32();
        
        if (subType == null || contextLen <= 0)
        {
            //当前类型不存在了，舍弃数据
            reader.BaseStream.Position += contextLen;
            this.LogWarning("Type Is Missing. Possible Lose Data.");
            return null;
        }

        object vo = Activator.CreateInstance(subType);

        //读取属性数量
        int len = reader.ReadInt32();
        if (len > 0)
        {
            for (int i = 0; i < len; i++)
            {
                //读取属性名
                string proName = reader.ReadString();
                bool isValid = reader.ReadBoolean();
                if (!isValid)
                    continue;

                //读取值类型
                byte typeCode = reader.ReadByte();
                //获取对应解析器
                IStreamParser parser = StreamManager.Instance.GetParser(typeCode);
                //读内容
                parser.Read(reader, vo, subType.GetField(proName));
            }
        }

        return vo;
    }
}