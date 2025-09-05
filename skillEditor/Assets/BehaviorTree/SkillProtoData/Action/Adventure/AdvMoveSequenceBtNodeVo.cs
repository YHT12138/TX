using System;
using UnityEngine;

[Serializable]
public class AdvMoveSequenceBtNodeVo : BaseActionBtNodeVo
{
    //角色id
    public string PID;
    //事件id
    public string EventID;
    //停止位置
    public string Pos;
}