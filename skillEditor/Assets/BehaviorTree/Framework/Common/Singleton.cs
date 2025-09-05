using System;
using UnityEngine;

public class SimpleSingleton<T> where T : new()
{
    private static T m_Instance;

    public static T Instance
    {
        get
        {
            if (m_Instance == null)
            {
                m_Instance = ((default(T) == null) ? Activator.CreateInstance<T>() : default(T));
            }
            return m_Instance;
        }
    }
}

public class Singleton<T> : BaseClass where T : new()
{
    private static T m_Instance;

    public static T Instance
    {
        get
        {
            if (m_Instance == null)
            {
                m_Instance = ((default(T) == null) ? Activator.CreateInstance<T>() : default(T));
            }
            return m_Instance;
        }
    }
}

public class SingletonMono<T> : CachedMonoBehaviour where T : CachedMonoBehaviour
{
    private static T m_Instance = null;

    public static T Instance
    {
        get
        {
            if (m_Instance == null)
            {
                GameObject gameObj = new GameObject();
                m_Instance = gameObj.AddComponent<T>();
            }

            return m_Instance;
        }
    }

    public static void DestroyInstance()
    {
        if (m_Instance == null)
        {
            return;
        }
        GameObject gameObj = m_Instance.CachedGameObject;
        GameObject.Destroy(gameObj);
    }
}
