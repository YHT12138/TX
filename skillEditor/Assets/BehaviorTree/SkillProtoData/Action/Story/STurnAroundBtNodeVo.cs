using System;
using UnityEngine;

[Serializable]
public class STurnAroundBtNodeVo : BaseActionBtNodeVo
{
    //角色id
    public string PID;
    //转向
    public SRoleDirectionType Direction;
}