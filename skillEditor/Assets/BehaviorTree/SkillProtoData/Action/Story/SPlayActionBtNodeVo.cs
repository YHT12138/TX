using System;
using UnityEngine;

[Serializable]
public class SPlayActionBtNodeVo : BaseActionBtNodeVo
{
    //角色ID
    public string PID;
    //动画名
    public string Action;
    //速率
    public float TimeScale = 1;
    //是否循环·
    public bool IsLoop = false;
    //是否重置
    public bool IsReset = true;
}