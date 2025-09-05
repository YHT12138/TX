using System;
using UnityEngine;
using System.Collections.Generic;
using UnityEngine.UI;
using Object = UnityEngine.Object;

public abstract class Panel : View, IPanel, IGuideElm
{
    public GameObject DisplayObject { get; set; }
    public bool IsInit { get; set; }

    protected Transform Transform;

    protected OPLogicBase opLogicBase;
    protected Canvas m_Canvas;
    protected GraphicRaycaster m_Raycaster;
    protected List<ISubPanel> m_SubPanels;
    protected List<IUIAnimation> m_AnimationList;
    protected int m_MaxAnimation;
    protected Action<string> m_AnimationCallback;

    /// <summary>
    /// 是否正在播放关闭动画
    /// </summary>
    public virtual bool IsPlayingUiAnimation { get; set; }

    /// <summary>
    /// 界面排序
    /// </summary>
    public int LayerSort
    {
        get
        {
            return this.m_Canvas.sortingOrder;
        }
        set
        {
            if (!this.m_Canvas.overrideSorting)
                this.m_Canvas.overrideSorting = true;

            this.m_Canvas.sortingLayerName = "UI";
            this.m_Canvas.sortingOrder = value;

            SortUpdateHandler();
        }
    }

    /// <summary>
    /// 排序发生变更
    /// </summary>
    protected virtual void SortUpdateHandler()
    {

    }

    /// <summary>
    /// 初始化窗口
    /// </summary>
    public virtual void Init(Type uiType)
    {
        if (this.DisplayObject == null)
        {
            //初始化界面显示对象
            this.m_SubPanels = new List<ISubPanel>();

            this.opLogicBase = new OPLogicBase(uiType.Name);
            if (this.opLogicBase.TargetGameObj == null)
            {
                Object prefabObj = UIManager.Instance.GetPrefab(uiType);
                GameObject uiGObj = Object.Instantiate(prefabObj) as GameObject;
                this.opLogicBase.SetPanelRoot(uiGObj);
            }

            this.m_Canvas = this.opLogicBase.GetRootCanvas();
            this.m_Raycaster = this.opLogicBase.GetRootRaycaster();

            if (this.DisplayObject == null)
            {
                this.DisplayObject = this.opLogicBase.TargetGameObj;
            }
            this.opLogicBase.InitComponentCache();


            this.Transform = this.DisplayObject.transform;
        }
        else
        {
            Show();
        }

        this.IsInit = true;
    }

    /// <summary>
    /// 重置布局
    /// </summary>
    public virtual void ResetLayout()
    {
        if (this.DisplayObject != null)
        {
            RectTransform rect = this.DisplayObject.GetComponent<RectTransform>();
            rect.anchorMin = Vector2.zero;
            rect.anchorMax = Vector2.one;
            rect.pivot = Vector2.zero;
            rect.localScale = Vector3.one;
            rect.offsetMin = Vector2.zero;
            rect.offsetMax = Vector2.zero;
        }
    }

    /// <summary>
    /// 绑定动画关系
    /// </summary>
    /// <param Name="animation"></param>
    public virtual void BindAnimation(IUIAnimation animation)
    {
        if (this.m_AnimationList == null)
        {
            this.m_AnimationList = new List<IUIAnimation>();
        }
        if (!this.m_AnimationList.Contains(animation))
        {
            this.m_AnimationList.Add(animation);
        }
    }


    public virtual void Open(object[] args = null)
    {
        this.Show();
    }


    /// <summary>
    /// 显示窗口
    /// </summary>
    public virtual void Show()
    {
        for (int i = 0; i < this.m_SubPanels.Count; i++)
        {
            this.m_SubPanels[i].Show();
        }

        if (!this.DisplayObject.activeSelf)
        {
            this.DisplayObject.SetActive(true);
        }

        AddEvent();
    }

    /// <summary>
    /// 隐藏窗口
    /// </summary>
    public virtual void Hide()
    {
        RemoveEvent();

        for (int i = 0; i < this.m_SubPanels.Count; i++)
        {
            this.m_SubPanels[i].Hide();
        }

        if (this.DisplayObject.activeSelf)
        {
            this.DisplayObject.SetActive(false);
        }
    }


    /// <summary>
    /// 添加子对象
    /// </summary>
    /// <param Name="parent"></param>
    /// <param Name="subPanel"></param>
    protected virtual void AddSubPanel(Transform parent, ISubPanel subPanel)
    {
        if (!parent.IsChildOf(this.DisplayObject.transform))
            return;

        subPanel.DisplayObject.transform.SetParent(parent);
        subPanel.DisplayObject.transform.localScale = Vector3.one;
        this.m_SubPanels.Add(subPanel);
    }

    /// <summary>
    /// 添加子对象
    /// </summary>
    /// <param Name="parent"></param>
    /// <param Name="subPanel"></param>
    protected virtual void AddSubPanel(ISubPanel subPanel)
    {
        this.m_SubPanels.Add(subPanel);
    }

    /// <summary>
    /// 移除子对象
    /// </summary>
    /// <param Name="subPanel"></param>
    protected virtual void RemoveSubPanel(ISubPanel subPanel)
    {
        if (this.m_SubPanels.IndexOf(subPanel) >= 0)
            this.m_SubPanels.Remove(subPanel);
    }

    /// <summary>
    /// 关闭窗口
    /// </summary>
    /// <param Name="isDestroy"></param>
    public virtual void Close(bool isDestroy)
    {
        if (isDestroy)
        {
            this.RemoveEvent();

            this.StopPanelAnimation(isDestroy);

            if (this.opLogicBase != null)
            {
                this.opLogicBase.SetPanelRoot(null);
                this.opLogicBase = null;
            }
            for (int i = 0; i < this.m_SubPanels.Count; i++)
            {
                this.m_SubPanels[i].Dispose();
            }
            this.m_SubPanels.Clear();

            this.Dispose();

        }
        else
        {
            Hide();
        }

        this.IsInit = false;
    }

    /// <summary>
    /// 播放关闭窗口动画
    /// </summary>
    /// <param Name="isDestroy"></param>
    public virtual void PlayCloseAnimation(bool isDestroy)
    {
        if (isDestroy)
        {
            Close(isDestroy);
        }
        else
        {
            PlayCloseAnimation();
        }
    }

    public void Dispose()
    {
        UnityEngine.Object.DestroyImmediate(this.DisplayObject);
        this.DisplayObject = null;
    }

    protected virtual void AddEvent()
    {
        
    }

    protected virtual void RemoveEvent()
    {
        
    }

    /// <summary>
    /// 播放打开界面动画
    /// </summary>
    public virtual void PlayOpenAnimation()
    {
        StopPanelAnimation();
        this.IsPlayingUiAnimation = true;

        if (this.m_AnimationList != null && this.m_AnimationList.Count > 0)
        {
            int max = this.m_AnimationList.Count;
            for (int i = 0; i < max; i++)
            {
                IUIAnimation animation = this.m_AnimationList[i];
                if (animation.IsPlayOpenAnimation && animation.Enabled)
                {
                    this.m_MaxAnimation++;
                }
            }

            if (this.m_MaxAnimation > 0)
            {
                //这里第二次循环看起来虽然低效，但根据实际使用频率与GC的关系这种写法相对较好
                for (int i = 0; i < max; i++)
                {
                    IUIAnimation animation = this.m_AnimationList[i];
                    if (animation.IsPlayOpenAnimation && animation.Enabled)
                    {
                        animation.DoOpen(OpenAnimationDoneHandler);
                    }
                }
            }
            else
            {
                OpenAnimationDoneHandler();
            }
        }
        else
        {
            OpenAnimationDoneHandler();
        }
    }

    /// <summary>
    /// 播放关闭界面动画
    /// </summary>
    protected virtual void PlayCloseAnimation()
    {
        StopPanelAnimation();
        this.IsPlayingUiAnimation = true;

        if (this.m_AnimationList != null && this.m_AnimationList.Count > 0)
        {
            int max = this.m_AnimationList.Count;
            for (int i = 0; i < max; i++)
            {
                IUIAnimation animation = this.m_AnimationList[i];
                if (animation.IsPlayCloseAnimation && animation.Enabled)
                {
                    this.m_MaxAnimation++;
                }
            }

            if (this.m_MaxAnimation > 0)
            {
                //这里第二次循环看起来虽然低效，但根据实际使用频率与GC的关系这种写法相对较好
                for (int i = 0; i < max; i++)
                {
                    IUIAnimation animation = this.m_AnimationList[i];
                    if (animation.IsPlayCloseAnimation && animation.Enabled)
                    {
                        animation.DoClose(CloseAnimationDoneHandler);
                    }
                }
            }
            else
            {
                CloseAnimationDoneHandler();
            }
        }
        else
        {
            CloseAnimationDoneHandler();
        }
    }

    /// <summary>
    /// 开启界面单个动画播放完毕
    /// </summary>
    protected virtual void OpenAnimationDoneHandler()
    {
        m_MaxAnimation--;
        if (m_MaxAnimation > 0)
        {
            return;
        }
        
        this.IsPlayingUiAnimation = false;
        

        UIManager.Instance.DispatchEvent(UIEventType.AnimationUpdate);
    }

    /// <summary>
    /// 关闭界面单个动画播放完毕
    /// </summary>
    protected virtual void CloseAnimationDoneHandler()
    {
        this.m_MaxAnimation--;
        if (this.m_MaxAnimation > 0)
        {
            return;
        }

        this.IsPlayingUiAnimation = false;
        this.Close(false);
    }

    /// <summary>
    /// 停止所有界面动画
    /// </summary>
    /// <param Name="isDestroy">是否销毁</param>
    public virtual void StopPanelAnimation(bool isDestroy = false)
    {
        this.m_MaxAnimation = 0;
        if (this.m_AnimationList != null && this.m_AnimationList.Count > 0)
        {
            for (int i = 0; i < this.m_AnimationList.Count; i++)
            {
                IUIAnimation animation = this.m_AnimationList[i];
                animation.Stop();
            }

            if (isDestroy)
                this.m_AnimationList.Clear();
        }

        this.IsPlayingUiAnimation = false;
    }

    /// <summary>
    /// 设置交互功能的激活状态
    /// </summary>
    /// <param Name="value"></param>
    private bool RaycasterEnabled
    {
        get
        {
            if (this.m_Raycaster != null)
                return this.m_Raycaster.enabled;

            return false;
        }
        set
        {
            if (this.m_Raycaster != null && this.m_Raycaster.enabled != value)
                this.m_Raycaster.enabled = value;

        }
    }


    /// <summary>
    /// 获取预制体的资源名
    /// </summary>
    /// <returns></returns>
    public virtual string GetPrefabName()
    {
        return this.GetType().Name;
    }

    /// <summary>
    /// 锁定摄像机
    /// </summary>
    public virtual bool IsLockCamera { get; }

    /// <summary>
    /// 暂停时间
    /// </summary>
    public virtual bool IsPauseTime { get; }

    /// <summary>
    /// 界面排序方式
    /// </summary>
    /// <param Name="panel"></param>
    public int CompareTo(IPanel panel)
    {
        if (this.LayerSort < panel.LayerSort)
        {
            return -1;
        }
        else if (this.LayerSort > panel.LayerSort)
        {
            return 1;
        }

        return 0;
    }

    /// <summary>
    /// 获取UI中的显示对象
    /// </summary>
    /// <param Name="name"></param>
    /// <returns></returns>
    public GameObject GetElm(string name)
    {
        if (this.opLogicBase != null && name != null)
        {
            return this.opLogicBase.GetGameObject(name);
        }
        return null;
    }
}