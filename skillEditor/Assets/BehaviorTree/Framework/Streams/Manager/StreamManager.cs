using System;
using System.Collections.Generic;
using System.IO;

public class StreamManager : Singleton<StreamManager>
{
    private Dictionary<Type, IStreamParser> m_Parsers = new Dictionary<Type, IStreamParser>();

    private Dictionary<byte, Type> m_TypeStore = new Dictionary<byte, Type>();
    private Dictionary<string, string> m_NameStore = new Dictionary<string, string>();

    private StreamRootVoParser m_RootParser = new StreamRootVoParser();

    private IStreamParser m_ObjectParser = new StreamObjectParser();

    public StreamManager()
    {
        this.m_Parsers[StreamFieldType.ByteType] = new StreamByteParser();
        this.m_Parsers[StreamFieldType.SByteType] = new StreamByteParser();
        this.m_Parsers[StreamFieldType.IntType] = new StreamIntParser();
        this.m_Parsers[StreamFieldType.FloatType] = new StreamFloatParser();
        this.m_Parsers[StreamFieldType.DoubleType] = new StreamDoubleParser();
        this.m_Parsers[StreamFieldType.LongType] = new StreamLongParser();
        this.m_Parsers[StreamFieldType.BoolType] = new StreamBoolParser();
        this.m_Parsers[StreamFieldType.StringType] = new StreamStringParser();
        this.m_Parsers[StreamFieldType.EnumType] = new StreamEnumParser();
        this.m_Parsers[StreamFieldType.ArrayType] = new StreamArrayParser();
        this.m_Parsers[StreamFieldType.ListType] = new StreamListParser();
        this.m_Parsers[StreamFieldType.DictionaryType] = new StreamDictionaryParser();
        this.m_Parsers[StreamFieldType.Vector2Type] = new StreamVector2Parser();
        this.m_Parsers[StreamFieldType.Vector2IntType] = new StreamVector2IntParser();
        this.m_Parsers[StreamFieldType.Vector3Type] = new StreamVector3Parser();
        this.m_Parsers[StreamFieldType.Vector3IntType] = new StreamVector3IntParser();
        this.m_Parsers[StreamFieldType.ColorType] = new StreamColorParser();
        this.m_Parsers[StreamFieldType.RectIntType] = new StreamRectIntParser();
        this.m_Parsers[StreamFieldType.BigIntType] = new StreamBigIntParser();
        this.m_Parsers[StreamFieldType.DateTimeType] = new StreamDateTimeParser();


        this.m_TypeStore.Add(StreamFieldType.ByteCode, StreamFieldType.ByteType);
        this.m_TypeStore.Add(StreamFieldType.SByteCode, StreamFieldType.SByteType);
        this.m_TypeStore.Add(StreamFieldType.IntCode, StreamFieldType.IntType);
        this.m_TypeStore.Add(StreamFieldType.FloatCode, StreamFieldType.FloatType);
        this.m_TypeStore.Add(StreamFieldType.DoubleCode, StreamFieldType.DoubleType);
        this.m_TypeStore.Add(StreamFieldType.LongCode, StreamFieldType.LongType);
        this.m_TypeStore.Add(StreamFieldType.BoolCode, StreamFieldType.BoolType);
        this.m_TypeStore.Add(StreamFieldType.StringCode, StreamFieldType.StringType);
        this.m_TypeStore.Add(StreamFieldType.EnumCode, StreamFieldType.EnumType);
        this.m_TypeStore.Add(StreamFieldType.ArrayCode, StreamFieldType.ArrayType);
        this.m_TypeStore.Add(StreamFieldType.ListCode, StreamFieldType.ListType);
        this.m_TypeStore.Add(StreamFieldType.DictionaryCode, StreamFieldType.DictionaryType);
        this.m_TypeStore.Add(StreamFieldType.Vector2Code, StreamFieldType.Vector2Type);
        this.m_TypeStore.Add(StreamFieldType.Vector2IntCode, StreamFieldType.Vector2IntType);
        this.m_TypeStore.Add(StreamFieldType.Vector3Code, StreamFieldType.Vector3Type);
        this.m_TypeStore.Add(StreamFieldType.Vector3IntCode, StreamFieldType.Vector3IntType);
        this.m_TypeStore.Add(StreamFieldType.ColorCode, StreamFieldType.ColorType);
        this.m_TypeStore.Add(StreamFieldType.RectIntCode, StreamFieldType.RectIntType);
        this.m_TypeStore.Add(StreamFieldType.BigIntCode, StreamFieldType.BigIntType);
        this.m_TypeStore.Add(StreamFieldType.DateTimeCode, StreamFieldType.DateTimeType);

        this.m_NameStore.Add(StreamFieldType.ByteType.ToString(), "Byte");
        this.m_NameStore.Add(StreamFieldType.SByteType.ToString(), "SByte");
        this.m_NameStore.Add(StreamFieldType.IntType.ToString(), "Int");
        this.m_NameStore.Add(StreamFieldType.FloatType.ToString(), "Float");
        this.m_NameStore.Add(StreamFieldType.DoubleType.ToString(), "Double");
        this.m_NameStore.Add(StreamFieldType.LongType.ToString(), "Long");
        this.m_NameStore.Add(StreamFieldType.BoolType.ToString(), "Bool");
        this.m_NameStore.Add(StreamFieldType.StringType.ToString(), "String");
        this.m_NameStore.Add(StreamFieldType.EnumType.ToString(), "Enum");
        this.m_NameStore.Add(StreamFieldType.ArrayType.ToString(), "Array");
        this.m_NameStore.Add(StreamFieldType.ListType.ToString(), "List");
        this.m_NameStore.Add(StreamFieldType.DictionaryType.ToString(), "Dictionary");
        this.m_NameStore.Add(StreamFieldType.Vector2Type.ToString(), "Vector2");
        this.m_NameStore.Add(StreamFieldType.Vector2IntType.ToString(), "Vector2Int");
        this.m_NameStore.Add(StreamFieldType.Vector3Type.ToString(), "Vector3");
        this.m_NameStore.Add(StreamFieldType.Vector3IntType.ToString(), "Vector3Int");
        this.m_NameStore.Add(StreamFieldType.ColorType.ToString(), "Color");
        this.m_NameStore.Add(StreamFieldType.RectIntType.ToString(), "RectInt");
        this.m_NameStore.Add(StreamFieldType.BigIntType.ToString(), "BigInt");
        this.m_NameStore.Add(StreamFieldType.DateTimeType.ToString(), "DateTime");
    }

    /// <summary>
    /// 将对象转换为二进制数据后再转换为字符串数据
    /// </summary>
    /// <param Name="obj"></param>
    /// <returns></returns>
    public string GetByteStr(object obj)
    {
        byte[] data = GetBytes(obj);
        return Convert.ToBase64String(data);
    }

    /// <summary>
    /// 将对象转换为二进制数据
    /// </summary>
    /// <param Name="obj"></param>
    /// <returns></returns>
    public byte[] GetBytes(object obj)
    {
        MemoryStream mStream = new MemoryStream();
        BinaryWriter writer = new BinaryWriter(mStream);


        this.m_RootParser.Write(writer, obj);
        byte[] bytes = mStream.ToArray();
        mStream.Close();

        return bytes;
    }

    /// <summary>
    /// 从二进制字符串数据转换为对象
    /// </summary>
    /// <param Name="dataStr"></param>
    /// <returns></returns>
    public object GetVoFromByteStr(string dataStr)
    {
        byte[] data = Convert.FromBase64String(dataStr);
        return GetVo(data);
    }

    /// <summary>
    /// 将二进制数据转换为对象
    /// </summary>
    /// <param Name="sourceBytes"></param>
    /// <param Name="len"></param>
    /// <returns></returns>
    public object GetVo(byte[] sourceBytes, int len = -1)
    {
        byte[] bytes = null;
        if (len > 0 && sourceBytes.Length != len)
        {
            bytes = new byte[len];
            Array.Copy(sourceBytes, bytes, len);
        }
        else
        {
            bytes = sourceBytes;
        }

        MemoryStream mStream = new MemoryStream(bytes);
        BinaryReader reader = new BinaryReader(mStream);

        object obj = this.m_RootParser.Read(reader);
        mStream.Close();

        return obj;
    }

    public IStreamParser GetParser(Type type)
    {
        if (type.IsClass)
        {
            if (type == StreamFieldType.StringType)
            {
                type = StreamFieldType.StringType;
            }
            else if (type.IsArray)
            {
                type = StreamFieldType.ArrayType;
            }
            else
            {
                if (StreamFieldType.ArrayType.IsAssignableFrom(type))
                {
                    type = StreamFieldType.ArrayType;
                }
                else if (StreamFieldType.ListType.IsAssignableFrom(type))
                {
                    type = StreamFieldType.ListType;
                }
                else if (StreamFieldType.DictionaryType.IsAssignableFrom(type))
                {
                    type = StreamFieldType.DictionaryType;
                }
                else
                {
                    //其他类型全部都用Object解析器
                    return this.m_ObjectParser;
                }
            }
        }
        else if (type.IsEnum)
        {
            type = StreamFieldType.EnumType;
        }


        if (!this.m_Parsers.ContainsKey(type))
        {
            this.LogError("没有找到对应类型的解析器：", type.Name);
            return null;
        }

        return this.m_Parsers[type];
    }

    public IStreamParser GetParser(byte code)
    {
        if (code == StreamFieldType.ObjectCode)
        {
            return this.m_ObjectParser;
        }

        if (!this.m_TypeStore.ContainsKey(code))
        {
            this.LogError("没有找到Code对应的类型的解析器：", code);
            return null;
        }

        return GetParser(this.m_TypeStore[code]);
    }

    public string GetTsClass(string name)
    {
        if (this.m_NameStore.ContainsKey(name))
            return this.m_NameStore[name];

        return name;
    }
}