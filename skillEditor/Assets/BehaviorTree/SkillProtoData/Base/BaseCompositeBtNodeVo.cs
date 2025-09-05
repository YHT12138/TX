using System;
using System.Collections.Generic;

[Serializable]
public abstract class BaseCompositeBtNodeVo : BaseBtNodeVo
{
    public List<BaseBtNodeVo> Childs = new List<BaseBtNodeVo>();
}