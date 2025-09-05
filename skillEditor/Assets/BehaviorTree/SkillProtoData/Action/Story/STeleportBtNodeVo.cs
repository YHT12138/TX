using System;
using UnityEngine;

[Serializable]
public class STeleportBtNodeVo : BaseActionBtNodeVo
{
    //事件/NPC id
    public string PID;
    //坐标
    public Vector2 Position;
}