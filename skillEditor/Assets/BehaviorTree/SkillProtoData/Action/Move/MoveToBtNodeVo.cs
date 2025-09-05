using System;
using UnityEngine;

[Serializable]
public class MoveToBtNodeVo : BaseBtNodeVo
{
    //移动速度
    public float Speed = 300;

    //目标类型
    public MoveToBtType Type = MoveToBtType.Target;

    //偏移
    public Vector3 Offset;

    //小于偏移时跳过
    public bool IsSkipWhenLessOffset;

    //指定的效果ID
    public string TargetAffectId;
}