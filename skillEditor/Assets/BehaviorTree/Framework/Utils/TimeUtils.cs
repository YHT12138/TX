using System;
using UnityEngine;

public class TimeUtils
{
    public const int Hour = 60 * 60;
    public const int Minute = 60;

    public const int TicksSecondRate = 10000000;
    public const int TicksMillisecondRate = 10000;

    public static long TimestampOffset
    {
        get;
        private set;
    }

    public static readonly DateTime Date1970 = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc);

    /// <summary>
    /// 当前时间戳，不带服务器时间校正
    /// </summary>
    /// <returns></returns>
    public static int GetTimestamp()
    {
        TimeSpan ts = DateTime.UtcNow - Date1970;
        return Convert.ToInt32(ts.TotalSeconds);
    }


    /// <summary>
    /// 把13位Utc时间戳转成本地时间
    /// </summary>
    /// <param Name="timestamp"></param>
    /// <returns></returns>
    public static DateTime GetLocalDateTime(long timestamp)
    {
        return new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddTicks(timestamp * 10000).ToLocalTime();
        //return new DateTime(timestamp * 10000, DateTimeKind.Utc).ToLocalTime();
    }


    /// <summary>
    /// 把13位Utc时间戳转成Utc时间
    /// </summary>
    /// <param Name="timestamp"></param>
    /// <returns></returns>
    public static DateTime GetUtcDateTime(long timestamp)
    {
        return new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddTicks(timestamp * 10000);
        //return new DateTime(timestamp * 10000, DateTimeKind.Utc);
    }

    /// <summary>
    /// 获取带服务器校正的本地时间
    /// </summary>
    /// <returns></returns>
    public static DateTime GetServerLocalDataTime()
    {
        return GetLocalDateTime(GetTimeStampL());
    }

    public static bool CheckTimeout(float curTime)
    {
        return Time.time >= curTime;
    }

    /// <summary>
    /// 检测服务端给的时间戳是否已经过时 -- Utc时间
    /// </summary>
    /// <param Name="compareTime"></param>
    /// <returns></returns>
    public static bool CheckLongTimeOut(long compareTime)
    {
        long syst = GetTimeStampL() / 1000;
        long ct = compareTime / 1000;
        return syst >= ct;
    }

    /// <summary>
    /// 获取Utc时间的13位Utc时间戳，带服务器时间校正
    /// </summary>
    /// <param Name="time"></param>
    /// <returns></returns>
    public static long GetTimeStampL(DateTime time)
    {
        long ts = ConvertUtcDateTimeToUtcLong(time) + TimestampOffset;
        return ts;
    }

    /// <summary>
    /// 获取13位Utc时间戳，带服务器时间校正
    /// </summary>
    /// <returns></returns>
    public static long GetTimeStampL()
    {
        return GetTimeStampL(DateTime.UtcNow);
    }


    /// <summary>
    /// 获取本地时间的13位Utc时间戳，带服务器时间校正
    /// </summary>
    /// <param Name="time"></param>
    /// <returns></returns>
    public static long GetLocalDataUtcTimeStampL(DateTime time)
    {
        long ts = ConvertLocalDateTimeToUtcLong(time) + TimestampOffset;
        return ts;
    }


    /// <summary>  
    /// 将本地时间转换为13位Utc时间戳格式
    /// </summary>  
    /// <param Name="time">本地时间</param>  
    /// <returns>long</returns>  
    public static long ConvertLocalDateTimeToUtcLong(DateTime time)
    {
        long t = (time.ToUniversalTime().Ticks - Date1970.Ticks) / 10000; //除10000调整为13位      
        return t;
    }

    /// <summary>
    /// 将Utc时间转换为13位Utc时间戳格式  
    /// </summary>
    /// <param Name="time">Utc时间</param>
    /// <returns></returns>
    public static long ConvertUtcDateTimeToUtcLong(DateTime time)
    {
        long t = (time.Ticks - Date1970.Ticks) / 10000; //除10000调整为13位      
        return t;
    }

    /// <summary>
    /// 将秒转变为时分秒字符串
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string ConvertSecondToHms(float value)
    {
        if (value > 0)
        {
            int hour = Mathf.FloorToInt(value) / Hour;
            int minute = Mathf.FloorToInt(value) % Hour / Minute;
            int second = Mathf.FloorToInt(value) % Minute;

            return StringUtils.TimeToString(hour, minute, second);
        }

        return "00:00:00";
    }

    /// <summary>
    /// 将秒转变为时分字符串
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string ConvertSecondToHm(float value)
    {
        if (value > 0)
        {
            int hour = Mathf.FloorToInt(value) / Hour;
            int minute = Mathf.FloorToInt(value) % Hour / Minute;

            return StringUtils.TimeToString(hour, minute);
        }

        return "00:00";
    }


    /// <summary>
    /// 将秒转变为分秒字符串
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static string ConvertSecondToMs(float value)
    {
        if (value > 0)
        {
            int minute = Mathf.FloorToInt(value) % Hour / Minute;
            int second = Mathf.FloorToInt(value) % Minute;

            return StringUtils.TimeToString(minute, second);
        }

        return "00:00";
    }

    /// <summary>
    /// 获取描述转换的小时单位
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static float GetHour(float value)
    {
        return value / Hour;
    }

    /// <summary>
    /// 获取描述转换的小时单位
    /// </summary>
    /// <param Name="value"></param>
    /// <returns></returns>
    public static float GetMinute(float value)
    {
        return value / Minute;
    }

    // /// <summary>
    // /// 获取当前的时间戳（秒）
    // /// </summary>
    // /// <returns></returns>
    // public static long GetNowSecond()
    // {
    //     return UnbiasedTime.Instance.Now().Ticks / TicksSecondRate;
    // }
    //
    // public static DateTime Now()
    // {
    //     return UnbiasedTime.Instance.Now();
    // }
}