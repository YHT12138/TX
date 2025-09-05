using System;
using System.Collections;

public class BaseClass : IBaseClass
{
    public void Log(params object[] info)
    {
        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }

        LogMgr.Instance.Log(this.ToString(), " => ", str);
    }

    public void LogWarning(params object[] info)
    {
        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }

        LogMgr.Instance.LogWarning(this.ToString(), " => ", str);
    }

    public void LogError(params object[] info)
    {
        IEnumerator em = info.GetEnumerator();
        string str = "";
        while (em.MoveNext())
        {
            str += em.Current + " ";
        }

        LogMgr.Instance.LogError(this.ToString(), " => ", str);
    }

    public void LogException(Exception exp)
    {
        LogMgr.Instance.LogException(exp);
    }
}