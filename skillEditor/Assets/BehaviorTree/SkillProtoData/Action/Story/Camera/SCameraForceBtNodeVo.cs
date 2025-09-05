using System;
using UnityEngine;

[Serializable]
public class SCameraForceBtNodeVo : BaseActionBtNodeVo
{
    //pID
    public string PID = "";
    //剧情id
    public string EID = "";
    //坐标
    public Vector2 Position;
    //移动时间
    public float MoveTime = 0.5f;

    //是否缩放
    public bool IsScale = false;
    //缩放
    public float Scale = 1.0f;
    //缩放时间
    public float ScaleTime = 0.5f;

}