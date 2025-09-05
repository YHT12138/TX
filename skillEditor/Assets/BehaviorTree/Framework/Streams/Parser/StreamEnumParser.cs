using System;
using System.IO;
using System.Reflection;

public class StreamEnumParser : BaseClass, IStreamParser
{
    public void Write(BinaryWriter writer, object vo, FieldInfo info)
    {
        //写入值标记
        writer.Write(true);
        //写入属性类型
        writer.Write(StreamFieldType.EnumCode);
        //写入值
        Write(writer, info.GetValue(vo));
    }

    public void Read(BinaryReader reader, object vo, FieldInfo info)
    {
        try
        {
            info.SetValue(vo, (int)GetValue(reader));
        }
        catch (Exception)
        {
            this.LogError(StreamManager.Instance.ToString(), "Read Enum Error");
        }
    }

    public void Write(BinaryWriter writer, object vo)
    {
        //写入类型
        writer.Write(vo.GetType().FullName);
        //写入值
        writer.Write((int)vo);
    }

    public object GetValue(BinaryReader reader)
    {
        string typeStr = reader.ReadString();
        int enumInt = reader.ReadInt32();

        Type type = Type.GetType(typeStr);
        if (type == null)
        {
            this.LogWarning("EnumType Is Missing. Possible Lose Data.");
            return 0;
        }

        if (!Enum.IsDefined(type, enumInt))
        {
            this.LogWarning("EnumValue Is Missing. Possible Lose Data.");
            return 0;
        }

        return enumInt; ;
    }
}