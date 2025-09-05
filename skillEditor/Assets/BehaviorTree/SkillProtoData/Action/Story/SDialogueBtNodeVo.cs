using System;
using UnityEngine;

[Serializable]
public class SDialogueBtNodeVo : BaseActionBtNodeVo
{
    //内容ID
    public int ContentId;
    //首句对话
    public bool IsFirst;
    //末句对话
    public bool IsLast;
}