using System;
using UnityEngine;
using Object = UnityEngine.Object;

public class ResourceLoader : IPoolInstance, IResLoader
{
    private string m_Path;
    private Object m_Resource;
    private ResourceRequest m_Request;
    
    /// <summary>
    /// 实时加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    /// <returns></returns>
    public object Load(string path, Type type)
    {
        this.m_Path = path;
        this.m_Resource = Resources.Load(path, type);
        return this.m_Resource;
    }

    /// <summary>
    /// 异步加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    public void LoadAsync(string path, Type type)
    {
        this.m_Path = path;
        this.m_Request = Resources.LoadAsync(path, type);
    }

    public void Impl()
    {

    }

    public void Recover()
    {
        this.m_Request = null;
        this.m_Resource = null;
    }

    public float Progress
    {
        get
        {
            if (IsDone)
            {
                return 1;
            }
            if (m_Resource != null)
            {
                return 1;
            }
            if (m_Request != null)
            {
                return m_Request.progress;
            }

            return 0;
        }
    }

    public bool IsDone
    {
        get
        {
            if (this.m_Resource != null)
            {
                return this.m_Resource != null;
            }
            if (this.m_Request != null)
            {
                return this.m_Request.isDone;
            }

            return false;
        }
    }

    public object Resource
    {
        get
        {
            if (this.m_Resource != null)
            {
                return this.m_Resource;
            }
            if (this.m_Request != null)
            {
                return this.m_Request.asset;
            }
            return null;
        }
    }

    public string Path
    {
        get { return this.m_Path; }
    }
}