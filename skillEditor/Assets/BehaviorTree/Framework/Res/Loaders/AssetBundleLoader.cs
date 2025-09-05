using System;
using UnityEngine;

public class AssetBundleLoader : IPoolInstance, IResLoader
{
    private string m_Path;
    private AssetBundle m_AssetBundle;
    private AssetBundleCreateRequest m_Request;

    /// <summary>
    /// 实时加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    /// <returns></returns>
    public object Load(string path, Type type)
    {
        this.m_Path = path;
        this.m_AssetBundle = AssetBundle.LoadFromFile(path);
        return this.m_AssetBundle.mainAsset;
    }

    /// <summary>
    /// 异步加载
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    public void LoadAsync(string path, Type type)
    {
        this.m_Path = path;
        this.m_Request = AssetBundle.LoadFromFileAsync(path);
    }

    public void Impl()
    {

    }

    public void Recover()
    {
        this.m_Request = null;
        this.m_AssetBundle = null;
    }

    public float Progress
    {
        get
        {
            if (IsDone)
            {
                return 1;
            }
            if (this.m_AssetBundle != null)
            {
                return 1;
            }
            if (this.m_Request != null)
            {
                return this.m_Request.progress;
            }

            return 0;
        }
    }

    public bool IsDone
    {
        get
        {
            if (this.m_AssetBundle != null)
            {
                return this.m_AssetBundle != null;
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
            if (this.m_AssetBundle != null)
            {
                return this.m_AssetBundle.mainAsset;
            }
            if (this.m_Request != null)
            {
                return this.m_Request.assetBundle.mainAsset;
            }
            return null;
        }
    }

    public string Path
    {
        get { return this.m_Path; }
    }
}