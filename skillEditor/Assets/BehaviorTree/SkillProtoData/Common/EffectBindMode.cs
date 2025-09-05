using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

public enum EffectBindMode
{
    UnitBody,//绑到人身上
    UnitBone,//绑定到人指定的骨骼
    UnitPosition,//和人位置一样
    Coord,//帮到阵位
    SkillEffectTarget,//绑到技能效果目标（只能是单目标）
}