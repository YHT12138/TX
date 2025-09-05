using System;
using UnityEngine;

[Serializable]
public class SMoveMajorRoleBtNodeVo : BaseActionBtNodeVo
{
    //坐标
    public Vector2 Position;
	// 是否瞬间移动
	public bool IsTeleport;
}