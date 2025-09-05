using System;
using UnityEngine;

[Serializable]
public class AdvNpcMoveBtNodeVo : BaseActionBtNodeVo
{
    //NPC id
    public string PID;
    //事件 id
    public string EID;
    //目的坐标
    public Vector2 Position;
    //冒泡内容
    public string Content;
    //是否循环
    public bool Loop = false;
    //间隔事件
    public float InternalTime;
}