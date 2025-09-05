using System;

[Serializable]
public class PlayYellSkillBtNodeVo : BaseActionBtNodeVo
{
    //聚焦对象
    public CoordType FocusType = CoordType.All;
    //动画持续时间
    public float PlayTime = 1.0f;
}