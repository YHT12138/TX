using System;
using UnityEngine;

public class BaseMonoBehaviourClass : MonoBehaviour, IBaseClass
{
    public void Log(params object[] info)
    {
        LogMgr.Instance.Log(this.ToString(), " => ", info);
    }

    public void LogWarning(params object[] info)
    {
        LogMgr.Instance.LogWarning(this.ToString(), " => ", info);
    }

    public void LogError(params object[] info)
    {
        LogMgr.Instance.LogError(this.ToString(), " => ", info);
    }

    public void LogException(Exception exp)
    {
        LogMgr.Instance.LogException(exp);
    }
}