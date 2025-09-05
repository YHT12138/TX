#if MAIN_CONTAIN

using UnityEngine;

public class ResInstDestroy : MonoBehaviour
{
    public LoadedAssetBundle OwnAssetBundle;

    private bool m_IsInit = false;
    private bool m_IsDispose = false;

    public void Init()
    {
        if (!m_IsInit)
        {
            m_IsInit = true;

            if(OwnAssetBundle != null)
            {
                OwnAssetBundle.IncInstRefCount();
            }
        }
    }

    void OnDestroy()
    {
        if (!m_IsDispose)
        {
            m_IsDispose = true;

            if (OwnAssetBundle != null)
            {
                OwnAssetBundle.DecInstRefCount();
            }
        }
    }
}

#endif