using System;
using UnityEngine;
using System.Collections.Generic;
using System.Linq;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using Object = UnityEngine.Object;

public class UIManager : SingletonEventListener<UIEventType, UIManager>, ICameraLockHandler
{

    //Panel实例的缓存库
    private Dictionary<Type, InstanceData> InstanceDict = new Dictionary<Type, InstanceData>();
    //Panel实例的缓存库，保存已关闭但未销毁的实例
    private Dictionary<Type, IPanel> InstanceCacheDict = new Dictionary<Type, IPanel>();
    //Panel说依赖的资源库
    private Dictionary<Type, Object> PrefabDict = new Dictionary<Type, Object>();
    //打开窗口的参数缓存库，存在于库中的对象都是属于正在加载资源的状态
    private Dictionary<Type, OpenArgs> OpenArgsDict = new Dictionary<Type, OpenArgs>();
    //销毁时的例外列表
    private List<Type> m_CloseAllExceptionList = new List<Type>();
    //UI摄像机
    private Camera m_UICamera;
    //根画布
    private Canvas m_RootCanvas;
    //画布缩放对象
    private CanvasScaler m_CanvasScaler;
    //摄像机是否应该锁定
    private bool m_IsLockCamera;
    private PointerEventData m_EventData;
    private List<RaycastResult> m_RaycastList = new List<RaycastResult>();

    private const float MaxResolution = 2.08f;
    private const float MinResolution = 1.5f;


    private const int SortOrderDistance = 5;
    /// <summary>
    /// 不同层级类型之间的排序间隔
    /// 注意SortingOrder的取值范围是 -32768 to 32767
    /// </summary>
    private const int LAYER_SORT_DISTANCE = 1000 - 1;

    private RectTransform m_UIRoot;
    /// <summary>
    /// 界面的根节点
    /// </summary>
    public Transform UIRoot { get {return m_UIRoot;} }


    /// <summary>
    /// 初始化UI管理器
    /// </summary>
    /// <param Name="root"></param>
    /// <param Name="layer"></param>
    public void Init(Transform root, int layer = 5)
    {
        this.m_UIRoot = root.Find("UIRoot").GetComponent<RectTransform>();
        this.m_UICamera = root.Find("UICamera").GetComponent<Camera>();
        this.m_RootCanvas = root.Find("UIRoot").GetComponent<Canvas>();
        this.m_CanvasScaler = this.m_UIRoot.GetComponent<CanvasScaler>();
        this.m_EventData = new PointerEventData(EventSystem.current);

        this.m_UIRoot.pivot = new Vector2(0.5f, 0.5f);
        
        FixCanvasScale();

        CameraMgr.Instance.AddLockHandler(this);
    }

    public Vector2 ResolutionSize
    {
        get
        {
            if (this.m_CanvasScaler != null)
                return this.m_CanvasScaler.referenceResolution;

            return Vector2.zero;
        }
        set
        {
            if (this.m_CanvasScaler != null)
            {
                this.m_CanvasScaler.referenceResolution = value;
            }
        }
    }

    public bool IsFullScreen
    {
        get { return Screen.fullScreen; }
        set { Screen.fullScreen = value; }
    }

    public void FixCanvasScale()
    {
        //float rangeRate = MaxResolution - MinResolution;
        //float curResolution = this.m_CanvasScaler.referenceResolution.x / this.m_CanvasScaler.referenceResolution.y;
        //float result = Mathf.Clamp((curResolution - MinResolution) / rangeRate, 0, 1);
        //this.m_CanvasScaler.matchWidthOrHeight = result;
    }


    /// <summary>
    /// 获取对应界面
    /// </summary>
    /// <param Name="type"></param>
    /// <returns></returns>
    private IPanel CreateInstance(Type type)
    {
        IPanel panel = null;
        if (this.InstanceCacheDict.ContainsKey(type))
        {
            panel = this.InstanceCacheDict[type];
            if (panel.IsPlayingUiAnimation)
            {
                //在缓存中的界面还正在播放关闭动画，需要强制停止才能重新使用
                panel.StopPanelAnimation(false);
            }
            //直接从缓存中取实例
            return panel;
        }

        //从库中反射
        string classPath = type.FullName;
        panel = SystemMgr.Instance.Assembly.CreateInstance(classPath) as IPanel;

        return panel;
    }

    /// <summary>
    /// 获取一个已加载的资源
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public Object GetPrefab(Type uiType)
    {
        if (this.PrefabDict.ContainsKey(uiType))
        {
            return this.PrefabDict[uiType];
        }

        return null;
    }

    /// <summary>
    /// 打开对应的窗口
    /// </summary>
    /// <param Name="uiType">窗口定义名</param>
    /// <param Name="args">窗口定义名</param>
    public IPanel Open(Type uiType, params object[] args)
    {
        return Open(uiType, LayerType.PopPanel, args);
    }

    /// <summary>
    /// 打开对应的窗口
    /// </summary>
    /// <param Name="uiType">窗口定义名</param>
    /// <param Name="layerType">窗口类型定义</param>
    public IPanel Open(Type uiType, LayerType layerType = LayerType.PopPanel)
    {
        return Open(uiType, layerType, null);
    }

    /// <summary>
    /// 打开对应的窗口
    /// </summary>
    /// <param Name="uiType">窗口定义名</param>
    /// <param Name="layerType">窗口类型定义</param>
    /// <param Name="args">初始化参数</param>
    public IPanel Open(Type uiType, LayerType layerType, params object[] args)
    {
        if (this.InstanceDict.ContainsKey(uiType))
        {
            //窗口已经存在，忽略处理
            this.InstanceDict[uiType].Panel.Open(args);
            return this.InstanceDict[uiType].Panel;
        }

        if (this.OpenArgsDict.ContainsKey(uiType))
        {
            //依赖的资源正在加载中
            return this.OpenArgsDict[uiType].Panel;
        }

        //创建窗口实例
        IPanel panel = CreateInstance(uiType);
        if (panel == null)
        {
            this.LogError(this.ToString(), "找不到对应Panel的定义:" + uiType.FullName);
            return null;
        }

        if (this.PrefabDict.ContainsKey(uiType))
        {
            //加载完成，直接打开窗口
            DoOpenUI(uiType, panel, layerType, true, args);
        }
        else
        {
            //开始异步加载
            this.OpenArgsDict[uiType] = new OpenArgs(uiType, panel, layerType, args);

            //GameResMgr.Instance.GetUIPrefabAsync(panel.GetPrefabName(), PrefabLoadedHandler);
            object uiPrefab = GameResMgr.Instance.GetUIPrefab(panel.GetPrefabName());
            PrefabLoadedHandler(uiPrefab, null);
        }

        return panel;
    }

    /// <summary>
    /// 界面依赖的资源加载完毕
    /// </summary>
    /// <param Name="data"></param>
    /// <param Name="args"></param>
    private void PrefabLoadedHandler(object data, object args)
    {
        Object prefab = data as Object;
        string uiName = prefab.name;
        Dictionary<Type, OpenArgs>.Enumerator em = OpenArgsDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Key.Name == uiName)
            {
                if (!PrefabDict.ContainsKey(em.Current.Key))
                {
                    //保存资源
                    this.PrefabDict.Add(em.Current.Key, prefab);
                }

                if (this.OpenArgsDict.ContainsKey(em.Current.Key))
                {
                    //打开窗口
                    OpenArgs oa = this.OpenArgsDict[em.Current.Key];
                    this.OpenArgsDict.Remove(em.Current.Key);
                    DoOpenUI(oa.UiType, oa.Panel, oa.LayerType, false, oa.Args);
                }
                break;
            }
        }
        em.Dispose();
    }

    /// <summary>
    /// 取消所有正在打开的界面
    /// </summary>
    public void CancelAllOpening()
    {
        OpenArgsDict.Clear();
    }

    /// <summary>
    /// 执行打开窗口的逻辑
    /// </summary>
    /// <param Name="uiType"></param>
    /// <param Name="panel"></param>
    /// <param Name="layerType"></param>
    /// <param Name="isInited"></param>
    /// <param Name="args"></param>
    private void DoOpenUI(Type uiType, IPanel panel, LayerType layerType, bool isInited, object[] args)
    {
        //处理界面排序
        int sort = GetLayerSort(layerType);
        
        //添加到实例列表，并初始化对象
        this.InstanceDict.Add(uiType, new InstanceData(panel, layerType));
        panel.StopPanelAnimation(false);
        if (!isInited)
            panel.Init(uiType);
        
        //将实际的显示对象放到画布中
        AddChild(panel.DisplayObject);
        //设置层级需要在界面已添加到画布后才生效，顺序不能变
        panel.LayerSort = sort;
        panel.ResetLayout();

        panel.Open(args);
        panel.PlayOpenAnimation();

        CheckCameraLocked();

        this.DispatchEvent(UIEventType.Open, panel);
    }

    /// <summary>
    /// 关闭界面
    /// </summary>
    /// <param Name="uiType">界面名</param>
    /// <param Name="isDestroy">是否销毁</param>
	public void Close(Type uiType, bool isDestroy = false)
    {
        if (this.OpenArgsDict.ContainsKey(uiType))
        {
            //UI正在加载
            this.OpenArgsDict.Remove(uiType);
            return;
        }

        IPanel panel = null;
        if (this.InstanceDict.ContainsKey(uiType))
        {
            InstanceData instanceData = this.InstanceDict[uiType];
            panel = instanceData.Panel;
            this.InstanceDict.Remove(uiType);
        }


        if (isDestroy)
        {
            if (this.InstanceCacheDict.ContainsKey(uiType))
                //需要彻底销毁
                this.InstanceCacheDict.Remove(uiType);

            if (this.PrefabDict.ContainsKey(uiType))
                this.PrefabDict.Remove(uiType);
        }
        else
        {
            if (panel != null)
            {
                if (!this.InstanceCacheDict.ContainsKey(uiType))
                    //不在缓存中时，将实例添加到缓存
                    this.InstanceCacheDict.Add(uiType, panel);
            }
        }

        if (panel != null)
        {
            panel.PlayCloseAnimation(isDestroy);
        }

        CheckCameraLocked();

        this.DispatchEvent(UIEventType.Close, this);
    }

    /// <summary>
    /// 指定的界面是否已打开
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public bool IsOpen(Type uiType)
    {
        return this.InstanceDict.ContainsKey(uiType);
    }

    /// <summary>
    /// 指定的界面是否已打开，并且动画播放完毕
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public bool IsPrepare(Type uiType)
    {
        IPanel panel = GetPanel(uiType);
        return panel != null && !panel.IsPlayingUiAnimation;
    }

    /// <summary>
    /// 获取已打开的界面
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public IPanel GetPanel(Type uiType)
    {
        if (this.InstanceDict.ContainsKey(uiType))
        {
            return this.InstanceDict[uiType].Panel;
        }

        return null;
    }

    /// <summary>
    /// 获取已打开的界面
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public T GetPanel<T>() where T:Panel
    {
        Type uiType = typeof(T);
        if (this.InstanceDict.ContainsKey(uiType))
        {
            return this.InstanceDict[uiType].Panel as T;
        }

        return null;
    }

    /// <summary>
    /// 获取已打开的界面
    /// </summary>
    /// <param Name="uiType"></param>
    /// <returns></returns>
    public IPanel GetPanel(string uiName)
    {
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Key.Name == uiName)
            {
                return em.Current.Value.Panel;
            }
        }
        em.Dispose();

        return null;
    }

    /// <summary>
    /// 显示UI
    /// </summary>
    /// <param Name="uiType"></param>
    public void ShowUI(Type uiType)
    {
        IPanel panel = GetPanel(uiType);
        if (panel != null)
        {
            panel.Show();
        }
    }

    /// <summary>
    /// 显示UI
    /// </summary>
    /// <param Name="uiType"></param>
    public void HideUI(Type uiType)
    {
        IPanel panel = GetPanel(uiType);
        if (panel != null)
        {
            panel.Hide();
        }
    }


    /// <summary>
    /// 关闭所有窗口
    /// </summary>
    /// <param Name="isDestroy">是否彻底销毁</param>
    public void CloseAll(bool isDestroy = false)
    {
        CloseAll(isDestroy, null);
    }

    /// <summary>
    /// 关闭所有窗口
    /// </summary>
    /// <param Name="isDestroy">是否彻底销毁</param>
    /// <param Name="withouts">排除处理的界面</param>
    public void CloseAll(bool isDestroy = false, params Type[] withouts)
    {
        if (this.InstanceDict.Count <= 0)
            return;

        List<Type> withoutList = new List<Type>();

        if (this.m_CloseAllExceptionList.Count > 0)
            withoutList.AddRange(this.m_CloseAllExceptionList);

        if (withouts != null && withouts.Length > 0)
            withoutList.AddRange(withouts);


        List<Type> uiList = new List<Type>();
        if (withoutList.Count > 0)
        {
            Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
            while (em.MoveNext())
            {
                if (!withoutList.Contains(em.Current.Key))
                {
                    uiList.Add(em.Current.Key);
                }
            }
            em.Dispose();
        }
        else
        {
            uiList.AddRange(this.InstanceDict.Keys.ToList());
        }


        if (isDestroy)
        {
            //销毁缓存中的UI
            Dictionary<Type, IPanel>.Enumerator cacheEm = this.InstanceCacheDict.GetEnumerator();
            while (cacheEm.MoveNext())
            {
                if (!uiList.Contains(cacheEm.Current.Key))
                    uiList.Add(cacheEm.Current.Key);
            }
            cacheEm.Dispose();
        }

        for (int i = 0; i < uiList.Count; i++)
        {
            Close(uiList[i], isDestroy);
        }
    }

    /// <summary>
    /// 关闭所有指定类型的窗口
    /// </summary>
    /// <param Name="layerType">窗口的类型定义</param>
    /// <param Name="isDestroy">是否彻底销毁</param>
    public void CloseAll(LayerType layerType, bool isDestroy = false)
    {
        if (this.InstanceDict.Count <= 0)
            return;

        List<Type> uiList = new List<Type>();
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Value.LayerType == layerType)
            {
                uiList.Add(em.Current.Key);
            }
        }
        em.Dispose();

        if (isDestroy)
        {
            //销毁缓存中的UI
            Dictionary<Type, IPanel>.Enumerator cacheEm = this.InstanceCacheDict.GetEnumerator();
            while (cacheEm.MoveNext())
            {
                if (this.InstanceDict.ContainsKey(cacheEm.Current.Key))
                {
                    InstanceData instanceData = this.InstanceDict[cacheEm.Current.Key];
                    if (instanceData.LayerType == layerType)
                    {
                        uiList.Add(cacheEm.Current.Key);
                    }
                }
            }
            cacheEm.Dispose();
        }

        for (int i = 0; i < uiList.Count; i++)
        {
            Close(uiList[i], isDestroy);
        }
    }

    /// <summary>
    /// 获取一个可用的层级排序
    /// </summary>
    /// <param Name="layerType"></param>
    /// <returns></returns>
    private int GetLayerSort(LayerType layerType)
    {
        int index = 0;
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            //这是一种不产生GC的遍历字典方法
            if (em.Current.Value.LayerType == layerType)
            {
                //每个UI排序间隔2个层，保留给sprite排序用
                em.Current.Value.Panel.LayerSort = (int) layerType + index * SortOrderDistance;
                index++;
            }
        }
        em.Dispose();

        return (int)layerType + index * SortOrderDistance; ;
    }

    /// <summary>
    /// 将窗口对象添加到画布中
    /// </summary>
    /// <param Name="displayOjbect"></param>
    public void AddChild(GameObject displayOjbect)
    {
        if (!displayOjbect.activeSelf)
        {
            displayOjbect.SetActive(true);
        }
        if (displayOjbect.transform.parent != null)
        {
            return;
        }
        displayOjbect.transform.SetParent(UIRoot);
        displayOjbect.transform.localPosition = Vector3.zero;
        displayOjbect.transform.localScale = Vector3.one;
    }

    /// <summary>
    /// 建立界面的动画关联
    /// </summary>
    /// <param Name="uiName"></param>
    /// <param Name="animation"></param>
    public void AddPanelAnimationRelation(string uiName, IUIAnimation animation)
    {
        IPanel panel = GetPanel(uiName);
        if (panel == null)
        {
            this.LogError("动画关联的界面【" + uiName + "】并没有创建，请检查挂动画的脚本指定的窗口名是否正确！");
            return;
        }

        panel.BindAnimation(animation);
    }

    public bool IsRaycastUI()
    {
        if (EventSystem.current.IsPointerOverGameObject())
        {
            return true;
        }

        if (CheckGuiRayCastObjects())
        {
            return true;
        }

        return false;
    }

    private bool CheckGuiRayCastObjects()
    {
        m_EventData.pressPosition = Input.mousePosition;
        m_EventData.position = Input.mousePosition;
        m_RaycastList.Clear();
        if (EventSystem.current != null)
            EventSystem.current.RaycastAll(m_EventData, m_RaycastList);
        return m_RaycastList.Count > 0;
    }


    /// <summary>
    /// 加载中的窗口临时参数缓存
    /// </summary>
    private class OpenArgs
    {
        public Type UiType { get; set; }
        public IPanel Panel { get; set; }
        public LayerType LayerType { get; set; }
        public object[] Args { get; set; }

        public OpenArgs(Type uiType, IPanel panel, LayerType layerType, object[] args)
        {
            this.UiType = uiType;
            this.Panel = panel;
            this.LayerType = layerType;
            this.Args = args;
        }
    }

    /// <summary>
    /// 已创建的窗口实例数据
    /// </summary>
    private class InstanceData
    {
        public IPanel Panel { get; set; }
        public LayerType LayerType { get; set; }

        public InstanceData(IPanel panel, LayerType layerType)
        {
            this.Panel = panel;
            this.LayerType = layerType;
        }
    }

    /// <summary>
    /// 检查摄像机是否应该锁定
    /// </summary>
    private void CheckCameraLocked()
    {
        this.m_IsLockCamera = GetIsLockCamera();

        if (this.IsPauseTime())
            UpdateManager.Instance.Pause();
        else
            UpdateManager.Instance.Resume();
    }

    public bool GetIsLockCamera()
    {
        if (this.InstanceDict.Count <= 0)
            return false;

        bool isLockCamera = false;
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Value.Panel.IsLockCamera)
            {
                isLockCamera = true;
                break;
            }
        }
        em.Dispose();

        return isLockCamera;
    }

    public bool IsPauseTime()
    {
        if (this.InstanceDict.Count <= 0)
            return false;

        bool isPauseTime = false;
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Value.Panel.IsPauseTime)
            {
                isPauseTime = true;
                break;
            }
        }
        em.Dispose();

        return isPauseTime;
    }

    /// <summary>
    /// 摄像机是否应该锁定
    /// </summary>
    public bool IsLockCamera
    {
        get { return this.m_IsLockCamera; }
    }

    public bool IsLockSceneClick
    {
        get { return this.m_IsLockCamera; }
    }

    public bool IsLockUiClick
    {
        get { return false; }
    }


    /// <summary>
    /// 是否存在任意弹出界面
    /// </summary>
    /// <returns></returns>
    public bool IsWithoutPopUi()
    {
        Dictionary<Type, InstanceData>.Enumerator em = this.InstanceDict.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Value.LayerType == LayerType.PopPanel)
            {
                return false;
            }
        }
        em.Dispose();

        return true;
    }

    /// <summary>
    /// 添加关闭全部界面排除的列表
    /// </summary>
    /// <param Name="type"></param>
    public void AddCloseAllException(Type type)
    {
        if (!this.m_CloseAllExceptionList.Contains(type))
            this.m_CloseAllExceptionList.Add(type);
    }

    /// <summary>
    /// 移除关闭全部界面排序的列表
    /// </summary>
    /// <param Name="type"></param>
    public void RemoveCloseAllException(Type type)
    {
        if (this.m_CloseAllExceptionList.Contains(type))
            this.m_CloseAllExceptionList.Remove(type);
    }

    public Camera Camera
    {
        get { return this.m_UICamera; }
    }

    public Vector2 CanvasSize
    {
        get { return this.m_UIRoot.sizeDelta; }
    }

    /// <summary>
    /// 获取适配的转换坐标
    /// </summary>
    /// <param Name="position"></param>
    /// <returns></returns>
    public Vector3 GetCanvasFitPosition(Vector3 position)
    {
        return new Vector3(position.x / this.m_RootCanvas.scaleFactor, position.y / this.m_RootCanvas.scaleFactor, position.z); ;
    }

    public void Destroy()
    {
        ClearEventListener();
    }
}
