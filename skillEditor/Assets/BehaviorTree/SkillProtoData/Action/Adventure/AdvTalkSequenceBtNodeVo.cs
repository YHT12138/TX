using System;
using UnityEngine;

[Serializable]
public class AdvTalkSequenceBtNodeVo : BaseActionBtNodeVo
{
    //角色id
    public string PID;
    //事件id
    public string EventID;
    //事件id对应对白内容
    public string Content;
    //是否循环
    public bool Loop = false;
    //间隔事件
    public float InternalTime;
}