using UnityEngine;

#if (!ILRUNTIME && !REFLECTION_HOTFIX) || HOTFIXDLL


public interface IGuideElm
{
    GameObject GetElm(string name);
}

#endif