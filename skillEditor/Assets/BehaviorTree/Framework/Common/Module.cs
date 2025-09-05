
using System;

public abstract class Module<T, U> : EventListener<U>, IModule where T : new()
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

    protected Module()
    {
        ModelManager.Instance.AddModel(this);
    }

    public abstract string ModelName { get; }

    /// <summary>
    /// 初始化
    /// </summary>
    public abstract void InitModelCacheData();

    /// <summary>
    /// 保存缓存数据
    /// </summary>
    public abstract void SaveCacheData();

    /// <summary>
    /// 模块号
    /// </summary>
    /// <returns></returns>
    public abstract byte GetCode();

    /// <summary>
    /// 清除数据缓存
    /// </summary>
    public virtual void ClearCacheData()
    {
        ClearEventListener();
    }
}