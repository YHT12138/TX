using System;
using System.IO;
using System.Reflection;

public interface IStreamParser
{
    /// <summary>
    /// 写入值
    /// </summary>
    /// <param Name="writer"></param>
    /// <param Name="vo"></param>
    /// <param Name="info"></param>
    void Write(BinaryWriter writer, object vo, FieldInfo info);

    /// <summary>
    /// 读取值
    /// </summary>
    /// <param Name="reader"></param>
    /// <param Name="vo"></param>
    /// <param Name="info"></param>
    void Read(BinaryReader reader, object vo, FieldInfo info);

    /// <summary>
    /// 写入值，数组/列表/字典专用
    /// </summary>
    /// <param Name="writer"></param>
    /// <param Name="vo"></param>
    void Write(BinaryWriter writer, object vo);

    /// <summary>
    /// 读取值，数组/列表/字典专用
    /// </summary>
    /// <param Name="reader"></param>
    /// <returns></returns>
    object GetValue(BinaryReader reader);
}