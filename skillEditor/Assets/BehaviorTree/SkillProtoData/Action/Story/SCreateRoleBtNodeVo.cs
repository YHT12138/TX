using System;
using UnityEngine;

[Serializable]
public class SCreateRoleBtNodeVo : BaseActionBtNodeVo
{
    //pID
    public string PID = "";
    //名字
    public string Name = "";
    //模型文件
    public string Prefab = "";
    //初始可见状态
    public bool Visible = true;
    //坐标
    public Vector2 Position = new Vector2(0,0);
    //转向
    public SRoleDirectionType Direction;
    //是否产生阻挡
    public bool Block = true;
}