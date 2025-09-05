using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class OPLogicBase : BaseClass
{
    public GameObject TargetGameObj
    {
        get;
        private set;
    }

    private Dictionary<string, UIComponentData> m_ComponentCacheDic = new Dictionary<string, UIComponentData>();

    public OPLogicBase()
	{
	}

	public OPLogicBase(string name)
	{
		this.TargetGameObj = OPLogicBase.GetPanelRoot(name);
	}

	public static GameObject GetPanelRoot(string name)
	{
		if (UIManager.Instance.UIRoot != null)
		{
			return OPLogicBase.GetGameObject(UIManager.Instance.UIRoot.gameObject, name);
		}
		return null;
    }

    public void SetPanelRoot(GameObject objRoot)
    {
        this.TargetGameObj = objRoot;
        this.m_ComponentCacheDic.Clear();
    }

    public void InitComponentCache()
    {
        var cache = this.TargetGameObj.GetComponent<UIComponentCache>();
        this.m_ComponentCacheDic = new Dictionary<string, UIComponentData>();
        if (cache != null)
        {
            foreach (var item in cache.ComponentList)
            {
                this.m_ComponentCacheDic[item.goName] = item;
            }
            UnityEngine.Object.Destroy(cache);
        }
    }

	public T GetComponent<T>(string childName) where T : UnityEngine.Object
    {
        UIComponentData cacheData;
        if (this.m_ComponentCacheDic.TryGetValue(childName, out cacheData))
        {
            if (cacheData != null)
            {
                foreach (var cacheObj in cacheData.components)
                {
                    if (cacheObj is T)
                    {
                        return cacheObj as T;
                    }
                }
                //未在缓存数据的加入缓存
                T component = cacheData.go.GetComponent<T>();
                if (component != null)
                {
                    cacheData.TryAddUIComponentData(component);
                }
                return component;
            }
        }
#if UNITY_EDITOR
        //Debug.LogFormat("组件：{0}.{1}.{2} 未找到ComponentCache缓存，使用查找引用", targetGameObj.Name, childName, typeof(T).ToString());
#endif
        GameObject gameObject = this.GetGameObject(childName);
        T componentT;
        if (gameObject == null)
        {
            componentT = default(T);
        }
        else
        {
            //未在缓存数据的加入缓存
            componentT = gameObject.GetComponent<T>();
            if (this.m_ComponentCacheDic.ContainsKey(childName))
            {
                this.m_ComponentCacheDic[childName].TryAddUIComponentData(componentT);
            }
        }
		return componentT;
	}

	public GameObject GetGameObject(string childName)
	{
        UIComponentData cacheData;
        if (this.m_ComponentCacheDic.TryGetValue(childName, out cacheData))
        {
            if (cacheData != null)
            {
                return cacheData.go;
            }
        }
#if UNITY_EDITOR
        //Debug.LogFormat("DisplayObject：{0} 未找到GameObject缓存，使用查找引用", childName);
#endif
        GameObject gameObject = OPLogicBase.GetGameObject(this.TargetGameObj, childName);
		if (gameObject != null)
		{
			this.OnCheckInit(childName, gameObject);
		}
		return gameObject;
	}

    public Canvas GetRootCanvas()
    {
        if (this.TargetGameObj != null)
        {
            return this.TargetGameObj.GetComponent<Canvas>();
        }
        return null;
    }

    public GraphicRaycaster GetRootRaycaster()
    {
        if (this.TargetGameObj != null)
        {
            return this.TargetGameObj.GetComponent<GraphicRaycaster>();
        }
        return null;
    }

    public static GameObject GetGameObject(GameObject obj, string childName)
	{
		if (obj == null)
		{
			return null;
		}
		if (obj.name == childName)
		{
			return obj;
		}
		for (int i = 0; i < obj.transform.childCount; i++)
		{
			Transform child = obj.transform.GetChild(i);
			GameObject gameObject = OPLogicBase.GetGameObject(child.gameObject, childName);
			if (gameObject != null)
			{
				return gameObject;
			}
		}
		return null;
	}

	private void OnCheckInit(string name, GameObject obj)
	{
		if (this.m_ComponentCacheDic.ContainsKey(name))
		{
			this.LogError("the same ui gameobject named == " + name);
			return;
		}
		this.m_ComponentCacheDic.Add(name, new UIComponentData(name, obj));
	}
}