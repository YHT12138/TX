using System;
using System.Collections.Generic;
using UnityEngine;
using Object = UnityEngine.Object;

public class LoaderArgs : IPoolInstance
{
    public uint AsyncId;
    public string Path;
    public Action<object, object[]> Handler;
    public object[] Args;

    public void Init(uint asyncId, string path, Action<object, object[]> handler, object[] args)
    {
        this.AsyncId = asyncId;
        this.Path = path;
        this.Handler = handler;
        this.Args = args;
    }

    public void Impl()
    {

    }

    public void Recover()
    {
        this.AsyncId = 0;
        this.Path = null;
        this.Handler = null;
        this.Args = null;
    }
}

public class GameResMgr : Singleton<GameResMgr>, IForceUpdate
{

    private Dictionary<string, IResLoader> m_LoaderStore = new Dictionary<string, IResLoader>();
    private List<LoaderArgs> m_AsyncHandlers = new List<LoaderArgs>();
    private Dictionary<string, object> m_CacheStore = new Dictionary<string, object>();
    private List<string> m_DonePathList = new List<string>(10);
    private Transform m_CacheTransform;
    private Transform m_AudioTransform;

    //加载请求的id
    private uint m_Id = 0;

    public const string ModelName = "GameResMgr";

    /// <summary>
    /// 加载UI
    /// </summary>
    /// <param Name="name"></param>
    /// <returns></returns>
    public Object GetUIPrefab(string name)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.UIPrefabPath + name;
        path = path.ToLower();

        return LoadResource<Object>(path);
    }

    /// <summary>
    /// 异步加载UI
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetUIPrefabAsync(string name, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.UIPrefabPath + name;
        path = path.ToLower();

        return LoadResourceAsync<Object>(path, callback, args);
    }

    /// <summary>
    /// 加载Prefab
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <returns></returns>
    public Object GetPrefab(string name, PrefabSubFolderName subFolder)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.PrefabPath + subFolder + "/"+ name;
        path = path.ToLower();

        return LoadResource<Object>(path);
    }

    /// <summary>
    /// 异步加载Prefab
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetPrefabAsync(string name, PrefabSubFolderName subFolder, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.PrefabPath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResourceAsync<Object>(path, callback, args);
    }

    /// <summary>
    /// 加载二进制数据
    /// </summary>
    /// <param Name="name"></param>
    /// <returns></returns>
    public TextAsset GetConfigBytes(string name)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.LocalDataPath + name;
        path = path.ToLower();

        return LoadResource<TextAsset>(path);
    }

    /// <summary>
    /// 异步加载二进制数据
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetConfigBytesAsync(string name, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.LocalDataPath + name;
        path = path.ToLower();

        return LoadResourceAsync<TextAsset>(path, callback, args);
    }


    /// <summary>
    /// 加载Texture
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <returns></returns>
    public Texture2D GetTexture(string name, TextureSubFolderName subFolder)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.TexturePath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResource<Texture2D>(path);
    }

    /// <summary>
    /// 异步加载Texture
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetTextureAsync(string name, TextureSubFolderName subFolder, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.TexturePath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResourceAsync<Texture2D>(path, callback, args);
    }


    /// <summary>
    /// 加载Sprite
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <returns></returns>
    public Sprite GetSprite(string name, TextureSubFolderName subFolder)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.TexturePath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResource<Sprite>(path);
    }

    /// <summary>
    /// 异步加载Sprite
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetSpriteAsync(string name, TextureSubFolderName subFolder, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.TexturePath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResourceAsync<Sprite>(path, callback, args);
    }

    /// <summary>
    /// 加载Material
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <returns></returns>
    public Material GetMaterial(string name, MaterialSubFolderName subFolder)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.MaterialPath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResource<Material>(path);
    }

    /// <summary>
    /// 异步加载Material
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    public uint GetMaterialAsync(string name, MaterialSubFolderName subFolder, Action<object, object[]> callback, params object[] args)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.MaterialPath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResourceAsync<Material>(path, callback, args);
    }

    /// <summary>
    /// 加载Audio
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="subFolder"></param>
    /// <returns></returns>
    public AudioClip GetAudioClip(string name, AudioSubFolderName subFolder)
    {
        string path = ResConfig.GetResRootPath() + ResConfig.AudioPath + subFolder + "/" + name;
        path = path.ToLower();

        return LoadResource<AudioClip>(path);
    }


    /// <summary>
    /// 加载资源
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="type"></param>
    /// <returns></returns>
    private T LoadResource<T>(string path)
    {
        path = path.ToLower();

        if (this.m_CacheStore.ContainsKey(path))
        {
            //已加载过，直接返回缓存中的资源
            return (T)this.m_CacheStore[path];
        }

        IResLoader loader = GetLoader(ResConfig.IsUseAssetBundle, false);

        object data = loader.Load(path, typeof(T));
        if (data == null)
        {
            this.LogError("资源加载失败：", path);
            PoolMgr.Instance.Recover(loader as IPoolInstance);

            return default(T);
        }

        SaveCache(path, data);
        PoolMgr.Instance.Recover(loader as IPoolInstance);

        return (T)data;
    }


    /// <summary>
    /// 异步加载资源
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    private uint LoadResourceAsync<T>(string path, Action<object, object[]> callback, object[] args)
    {
        path = path.ToLower();

        if (this.m_CacheStore.ContainsKey(path))
        {
            //资源加载完成
            return AddHandler(path, callback, args);
        }

        if (this.m_LoaderStore.ContainsKey(path))
        {
            //资源正在加载中
            return AddHandler(path, callback, args);
        }


        IResLoader loader = GetLoader(ResConfig.IsUseAssetBundle, false);
        
        loader.LoadAsync(path, typeof(T));
        this.m_LoaderStore.Add(path, loader);

        uint asyncId = AddHandler(path, callback, args);

        return asyncId;
    }

    /// <summary>
    /// 添加加载完成回调
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="callback"></param>
    /// <param Name="args"></param>
    /// <returns></returns>
    private uint AddHandler(string path, Action<object, object[]> callback, object[] args)
    {
        if (callback != null)
        {
            LoaderArgs loaderArgs = PoolMgr.Instance.Impl<LoaderArgs>();
            loaderArgs.Init(++this.m_Id, path, callback, args);
            this.m_AsyncHandlers.Add(loaderArgs);


            if (this.m_CacheStore.ContainsKey(path))
            {
                TimerHeap.Instance.CallLater(0.1f, LoadComplete, path, this.m_CacheStore[path]);
            }
            else
            {
                CheckHandler();
            }

            
            
            return loaderArgs.AsyncId;
        }

        return 0;
    }


    /// <summary>
    /// 缓存加载完成的资源
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="data"></param>
    private void SaveCache(string path, object data)
    {
        if (this.m_CacheStore.ContainsKey(path) || data == null)
            return;

        this.m_CacheStore.Add(path, data);
    }

    /// <summary>
    /// 获取一个加载器
    /// </summary>
    /// <param Name="isUseAssetBundle"></param>
    /// <param Name="isBytes"></param>
    /// <returns></returns>
    private IResLoader GetLoader(bool isUseAssetBundle, bool isBytes)
    {
        IResLoader loader = null;

        if (isUseAssetBundle)
        {
            if (isBytes)
                loader = PoolMgr.Instance.Impl<BytesLoader>();
            else
                loader = PoolMgr.Instance.Impl<AssetBundleLoader>();
        }
        else
        {
            loader = PoolMgr.Instance.Impl<ResourceLoader>();
        }

        return loader;
    }

    /// <summary>
    /// 检查是否需要开启资源加载完成检测
    /// </summary>
    private void CheckHandler()
    {
        if (this.m_LoaderStore.Count > 0 || this.m_AsyncHandlers.Count > 0)
        {
            UpdateManager.Instance.AddHandler(this);
        }
    }

    /// <summary>
    /// 删除加载器的回调，但不会停止加载
    /// </summary>
    /// <param Name="asyncId"></param>
    public void RemoveLoader(long asyncId)
    {
        if (this.m_AsyncHandlers.Count > 0)
        {
            int index = -1;
            int len = this.m_AsyncHandlers.Count;
            for (int i = 0; i < len; i++)
            {
                LoaderArgs args = this.m_AsyncHandlers[i];

                if (args.AsyncId == asyncId)
                {
                    index = i;
                    break;
                }
            }

            if (index >= 0)
            {
                LoaderArgs args = this.m_AsyncHandlers[index];
                this.m_AsyncHandlers.RemoveAt(index);
                PoolMgr.Instance.Recover(args);
            }
        }
    }


    /// <summary>
    /// 更新
    /// </summary>
    /// <param Name="deltaTime"></param>
    public void OnUpdate(float deltaTime)
    {
        if (this.m_LoaderStore.Count > 0)
        {
            Dictionary<string, IResLoader>.Enumerator em = this.m_LoaderStore.GetEnumerator();
            while (em.MoveNext())
            {
                //检查资源加载完成
                if (em.Current.Value.IsDone)
                {
                    this.m_DonePathList.Add(em.Current.Key);
                }
            }
            em.Dispose();
        }


        if (this.m_DonePathList.Count > 0)
        {
            //处理已加载完成的资源列表
            int len = this.m_DonePathList.Count;
            for (int i = 0; i < len; i++)
            {
                string path = this.m_DonePathList[i];

                if (this.m_LoaderStore.ContainsKey(path))
                {
                    //加载的资源属于正在加载并且完成的
                    IResLoader loader = this.m_LoaderStore[path];
                    this.m_LoaderStore.Remove(path);


                    if (loader.Resource != null)
                    {
                        if (!this.m_CacheStore.ContainsKey(loader.Path))
                            this.m_CacheStore.Add(loader.Path, loader.Resource);
                    }
                    else
                    {
                        PopMgr.Instance.Show("load resources fail:" + loader.Path);
                        this.LogError("load resources fail:", loader.Path);
                    }

                    LoadComplete(loader.Path, loader.Resource);

                    PoolMgr.Instance.Recover(loader as IPoolInstance);
                }
                else if (this.m_CacheStore.ContainsKey(path))
                {
                    LoadComplete(path, this.m_CacheStore[path]);
                }
            }
        }
        this.m_DonePathList.Clear();

        

        if (this.m_LoaderStore.Count <= 0 && this.m_AsyncHandlers.Count <= 0)
        {
            UpdateManager.Instance.RemoveHandler(this);
        }
    }

    private void LoadComplete(string path, object data)
    {
        if (this.m_AsyncHandlers.Count > 0)
        {
            int len = this.m_AsyncHandlers.Count;
            for (int i = len - 1; i >= 0; i--)
            {
                LoaderArgs args = this.m_AsyncHandlers[i];
                if (args.Path == path)
                {
                    //移除加载对象
                    this.m_AsyncHandlers.RemoveAt(i);

                    args.Handler(data, args.Args);
                    PoolMgr.Instance.Recover(args);
                }
            }
        }
    }

    /// <summary>
    /// 手动添加资源缓存
    /// </summary>
    /// <param Name="path"></param>
    /// <param Name="data"></param>
    public void ManualCacheRes(string path, object data)
    {
        if (this.m_CacheStore.ContainsKey(path))
            this.m_CacheStore[path] = data;
        else
            this.m_CacheStore.Add(path, data); 
    }

    public Transform CacheTransform
    {
        get
        {
            if (this.m_CacheTransform == null)
            {
                GameObject go = new GameObject();
                go.AddComponent<AlwaysCache>();
                go.name = "CacheTransform";
                this.m_CacheTransform = go.transform;
            }

            return this.m_CacheTransform;
        }
    }

    public Transform AudioTransform
    {
        get
        {
            if (this.m_AudioTransform == null)
            {
                GameObject go = new GameObject();
                go.AddComponent<AlwaysCache>();
                go.name = "AudioTransform";
                this.m_AudioTransform = go.transform;
            }

            return this.m_AudioTransform;
        }
    }
}