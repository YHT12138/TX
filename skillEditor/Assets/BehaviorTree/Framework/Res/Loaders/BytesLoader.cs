using System;
using UnityEngine;

public class BytesLoader : IPoolInstance, IResLoader
{
    private string m_Path;
    private WWW m_Www;

    /// <summary>
    /// 实时加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    /// <returns></returns>
    public object Load(string path, Type type)
    {
        this.m_Path = path;
        m_Www = new WWW(path);

        return null;
    }

    /// <summary>
    /// 异步加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    public void LoadAsync(string path, Type type)
    {
        this.m_Path = path;
        m_Www = new WWW(path);
    }

    public void Impl()
    {

    }

    public void Recover()
    {
        m_Www = null;
    }

    public float Progress
    {
        get
        {
            if (IsDone)
            {
                return 1;
            }
            if (m_Www != null)
            {
                return m_Www.progress;
            }

            return 0;
        }
    }

    public bool IsDone
    {
        get
        {
            if (m_Www != null)
            {
                return m_Www.isDone;
            }
            
            return false;
        }
    }

    public object Resource
    {
        get
        {
            if (m_Www != null)
            {
                return m_Www.bytes;
            }
            
            return null;
        }
    }

    public string Path
    {
        get { return this.m_Path; }
    }
}