using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LogMgr : SimpleSingleton<LogMgr>
{
    private List<string> m_DicStore = new List<string>();

    private int m_Max = 100;
    private LogLevelType m_Level = LogLevelType.Log;

    public void Init(int len = 100, LogLevelType level = LogLevelType.Log)
    {
        this.m_Max = Mathf.Clamp(len, 1, 1000);
        this.m_Level = level;

#if !UNITY_EDITOR
        this.m_Level = (LogLevelType)Mathf.Clamp((int)level, (int)LogLevelType.Warning, (int)LogLevelType.Error);
#endif
    }

    /// <summary>
    /// 记录信息
    /// </summary>
    /// <param Name="info"></param>
    public void Log(params object[] info)
    {
        if (this.m_Level > LogLevelType.Log)
            return;

        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }

        string s = string.Format("[Log] [{0:yyyy-MM-dd HH:mm:ss ffff}] {1}", DateTime.Now, str);
        Debug.Log(s);

        AddLog(s);
    }

    /// <summary>
    /// 记录警告
    /// </summary>
    /// <param Name="info"></param>
    public void LogWarning(params object[] info)
    {
        if (this.m_Level > LogLevelType.Warning)
            return;

        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }
        string s = string.Format("[LogWarning] [{0:yyyy-MM-dd HH:mm:ss ffff}] {1}", DateTime.Now, str);
        Debug.LogWarning(s);

        AddLog(s);
    }

    /// <summary>
    /// 记录错误
    /// </summary>
    /// <param Name="info"></param>
    public void LogError(params object[] info)
    {
        if (this.m_Level > LogLevelType.Error)
            return;

        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }
        string s = string.Format("[LogError] [{0:yyyy-MM-dd HH:mm:ss ffff}] {1}", DateTime.Now, str);
        Debug.LogError(s);

        AddLog(s);
    }

    /// <summary>
    /// 记录异常
    /// </summary>
    /// <param Name="exp"></param>
    public void LogException(Exception exp)
    {
        string s = string.Format("[LogException] [{0}:yyyy-MM-dd HH:mm:ss ffff}] {1}", DateTime.Now, exp.StackTrace);
        Debug.LogException(exp);

        AddLog(s);
    }

    /// <summary>
    /// 添加到记录库
    /// </summary>
    /// <param Name="info"></param>
    private void AddLog(string info)
    {
        if (this.m_DicStore.Count >= this.m_Max)
            this.m_DicStore.RemoveAt(0);

        this.m_DicStore.Add(info);
    }

    /// <summary>
    /// 获取所有Log记录
    /// </summary>
    /// <returns></returns>
    public List<string> GetLogs()
    {
        return this.m_DicStore;
    }
}
