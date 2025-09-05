using System;

[Serializable]
public class HitBtNodeVo: BaseDecoratorBtNodeVo
{
    public CompositeType Type = CompositeType.Sequence;
    public bool IsMerge = false;
}