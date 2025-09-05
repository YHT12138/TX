using System;
using System.Collections.Generic;
using System.Numerics;
using System.Text;
using UnityEngine;

public class StringUtils
{

    public static string ToPercent(float value, int len = 0)
    {
        double resultValue = Math.Round(value * 100, len);
        
        return resultValue.ToString();
    }

    /// <summary>
    /// 数字转换字符串，在前缀填充指定数字
    /// </summary>
    /// <param Name="value"></param>
    /// <param Name="len"></param>
    /// <param Name="fill"></param>
    /// <returns></returns>
    public static string FillPrefixToString(int value, int len, int fill)
    {
        string valueStr = value.ToString();
        
        if (valueStr.Length < len)
        {
            int fillLen = len - valueStr.Length;
            while (fillLen > 0)
            {
                valueStr = fill + valueStr;
                fillLen--;
            }
        }

        return valueStr;
    }

    /// <summary>
    /// 时间转为时：分：秒
    /// </summary>
    /// <param Name="hour"></param>
    /// <param Name="minute"></param>
    /// <param Name="second"></param>
    /// <returns></returns>
    public static string TimeToString(int hour, int minute, int second)
    {
        return FillPrefixToString(hour, 2, 0) + ":" +
               FillPrefixToString(minute, 2, 0) + ":" +
               FillPrefixToString(second, 2, 0);
    }

    /// <summary>
    /// 时间转为时：分：秒
    /// </summary>
    /// <param Name="hour"></param>
    /// <param Name="minute"></param>
    /// <param Name="second"></param>
    /// <returns></returns>
    public static string TimeToString(int minute, int second)
    {
        return FillPrefixToString(minute, 2, 0) + ":" +
               FillPrefixToString(second, 2, 0);

    }


    private const int KValue = 1000;
    private const int KValueLen = 3;
    public static string GetMathValue(long value, string sign)
    {
        string prefixSign = value >= 0 ? "" : "-";
        value = Math.Abs(value);
        string valueStr = "";
        while (true)
        {
            string partStr = (value % KValue).ToString();
            value = value / KValue;
            while (partStr.Length < KValueLen && value > 0)
            {
                partStr = "0" + partStr;
            }

            if (value > 0)
                valueStr = sign + partStr + valueStr;
            else
                valueStr = partStr + valueStr;

            if (value <= 0)
                break;
        }

        return prefixSign + valueStr;
    }



    private static List<string> SimpleMathSuffix = new List<string>{"","K","M","B","T", "AA", "BB", "CC", "DD", "EE", "FF", "GG", "HH", "II", "JJ", "KK", "LL", "MM", "NN", "OO", "PP", "QQ", "RR", "SS", "TT", "UU", "VV", "WW", "XX", "YY", "ZZ" };

    /// <summary>
    /// 结果包含正负号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_FullSign(BigInteger value)
    {
        string sign = "";

        if (value > 0)
            sign = "+";
        else if (value < 0)
            sign = "-";

        return sign + GetSimpleValue_NoSign(value);
    }

    /// <summary>
    /// 结果只包含正号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_UpperSignOnly(BigInteger value)
    {
        return (value > 0 ? "+" : "") + GetSimpleValue_NoSign(value);
    }

    /// <summary>
    /// 结果只包含负号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_LowerSignOnly(BigInteger value)
    {
        return (value < 0 ? "-" : "") + GetSimpleValue_NoSign(value);
    }

    /// <summary>
    /// 结果没有前缀符号（加减号）
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_NoSign(BigInteger value)
    {
        int signIndex = 0;
        BigInteger tempLeftValue = BigInteger.Abs(value);
        BigInteger tempRightValue = 0;

        while (tempLeftValue >= KValue)
        {
            tempRightValue = tempLeftValue % KValue;
            tempLeftValue /= KValue;
            signIndex = Mathf.Clamp(signIndex + 1, 0, SimpleMathSuffix.Count - 1);
        }

        string leftStr = tempLeftValue.ToString();
        if (signIndex > 0)
        {
            int addRightLen = 3 - leftStr.Length;

            if (addRightLen > 0)
            {
                string rightStr = tempRightValue.ToString();
                while (rightStr.Length < addRightLen)
                {
                    rightStr = "0" + rightStr;
                }

                leftStr += "." + rightStr.Substring(0, addRightLen);
            }

            return leftStr + SimpleMathSuffix[signIndex];
        }

        return leftStr;
    }

    /// <summary>
    /// 结果包含正负号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_FullSign(int value)
    {
        string sign = "";

        if (value > 0)
            sign = "+";
        else if (value < 0)
            sign = "-";

        return sign + GetSimpleValue_NoSign(value);
    }

    /// <summary>
    /// 结果只包含正号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_UpperSignOnly(int value)
    {
        return (value > 0 ? "+" : "") + GetSimpleValue_NoSign(value);
    }

    /// <summary>
    /// 结果只包含负号
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string GetSimpleValue_LowerSignOnly(int value)
    {
        return (value < 0 ? "-" : "") + GetSimpleValue_NoSign(value);
    }

    public static string GetSimpleValue_NoSign(int value)
    {
        int signIndex = 0;
        double tempLeftValue = Math.Abs((double) value);
        double tempRightValue = 0;

        while (tempLeftValue >= KValue)
        {
            tempRightValue = tempLeftValue % KValue;
            tempLeftValue /= KValue;
            signIndex = Mathf.Clamp(signIndex + 1, 0, SimpleMathSuffix.Count - 1);
        }

        string leftStr = tempLeftValue.ToString();
        if (signIndex > 0)
        {
            int addRightLen = 3 - leftStr.Length;

            if (addRightLen > 0)
            {
                string rightStr = tempRightValue.ToString();
                while (rightStr.Length < addRightLen)
                {
                    rightStr = "0" + rightStr;
                }

                leftStr += "." + rightStr.Substring(0, addRightLen);
            }

            return leftStr + SimpleMathSuffix[signIndex];
        }

        return leftStr;
    }

    /// <summary>
    /// 替换字符串
    /// </summary>
    /// <param Name="source"></param>
    /// <param Name="find"></param>
    /// <param Name="replace"></param>
    public static string ReplaceStr(string source, string find, string replace)
    {
        if (string.IsNullOrEmpty(source))
            return source;

        return source.Replace(find, replace);
    }

    public static int GetASCIILen(string str)
    {
        if (string.IsNullOrEmpty(str))
            return 0;

        ASCIIEncoding ascii = new ASCIIEncoding();
        byte[] bytes = ascii.GetBytes(str);
        int len = 0;
        for (int i = 0; i < bytes.Length; i++)
        {
            if ((int) bytes[i] == 63)
                len += 2;
            else
                len += 1;
        }

        return len;
    }

    public static string GetPriceFlag(string valueStr)
    {
        string flag = "";

        if (!string.IsNullOrEmpty(valueStr))
        {
            
            char[] chars = valueStr.ToCharArray();
            for (int i = 0; i < chars.Length; i++)
            {
                if (chars[i] < 48 || chars[i] > 57)
                    flag += chars[i];
                else
                    break;
            }
        }

        return flag;
    }
}