using System;
using System.Collections;
using System.Numerics;
using UnityEngine;
using Vector2 = UnityEngine.Vector2;
using Vector3 = UnityEngine.Vector3;

public class StreamFieldType
{
    public const byte ByteCode = 0;
    public const byte SByteCode = 1;
    public const byte IntCode = 2;
    public const byte FloatCode = 3;
    public const byte DoubleCode = 4;
    public const byte LongCode = 5;
    public const byte BoolCode = 6;
    public const byte StringCode = 7;
    public const byte EnumCode = 8;
    public const byte ArrayCode = 9;
    public const byte ObjectCode = 10;
    public const byte ListCode = 11;
    public const byte DictionaryCode = 12;
    public const byte Vector2Code = 13;
    public const byte Vector2IntCode = 14;
    public const byte Vector3Code = 15;
    public const byte Vector3IntCode = 16;
    public const byte ColorCode = 17;
    public const byte RectIntCode = 18;
    public const byte BigIntCode = 19;
    public const byte DateTimeCode = 20;



    public static readonly Type ByteType = typeof(byte);
    public static readonly Type SByteType = typeof(sbyte);
    public static readonly Type IntType = typeof(int);
    public static readonly Type FloatType = typeof(float);
    public static readonly Type DoubleType = typeof(double);
    public static readonly Type LongType = typeof(long);
    public static readonly Type BoolType = typeof(bool);
    public static readonly Type StringType = typeof(String);
    public static readonly Type EnumType = typeof(EnumField);
    public static readonly Type ArrayType = typeof(Array);
    public static readonly Type ObjectType = typeof(object);
    public static readonly Type ListType = typeof(IList);
    public static readonly Type DictionaryType = typeof(IDictionary);
    public static readonly Type Vector2Type = typeof(Vector2);
    public static readonly Type Vector2IntType = typeof(Vector2Int);
    public static readonly Type Vector3Type = typeof(Vector3);
    public static readonly Type Vector3IntType = typeof(Vector3Int);
    public static readonly Type ColorType = typeof(Color);
    public static readonly Type RectIntType = typeof(RectInt);
    public static readonly Type BigIntType = typeof(BigInteger);
    public static readonly Type DateTimeType = typeof(DateTime);

    //
    // public static readonly string ByteTypeStr = ByteType.ToString();
    // public static readonly string SByteTypeStr = SByteType.ToString();
    // public static readonly string IntTypeStr = IntType.ToString();
    // public static readonly string FloatTypeStr = FloatType.ToString();
    // public static readonly string DoubleTypeStr = DoubleType.ToString();
    // public static readonly string LongTypeStr = LongType.ToString();
    // public static readonly string BoolTypeStr = BoolType.ToString();
    // public static readonly string StringTypeStr = StringType.ToString();
    // public static readonly string EnumTypeStr = EnumType.ToString();
    // public static readonly string ArrayTypeStr = ArrayType.ToString();
    // public static readonly string ObjectTypeStr = ObjectType.ToString();
    // public static readonly string ListTypeStr = ListType.ToString();
    // public static readonly string DictionaryTypeStr = DictionaryType.ToString();



    enum EnumField{Null}
}

