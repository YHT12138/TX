using System;
using DG.Tweening;
using UnityEngine;

public class UIAnimationScale : MonoBehaviour, IUIAnimation
{
    public string PanelName;
    public Vector3 FromScale = new Vector3(0.3f, 0.3f, 1);
    public Ease OpenEase = Ease.OutBack;
    public float OpenDelay = 0;
    public float OpenDuration = 0.3f;
    public Vector3 ToScale = Vector3.one;
    public Ease CloseEase = Ease.InBack;
    public float CloseDuration = 0.2f;
    public float CloseDelay = 0;
    public bool PlayOpenAnimation = true;
    public bool PlayCloseAnimation = true;


    private Tweener m_Tweener;
    private Action m_Callback;

    void Awake()
    {
        if (!string.IsNullOrEmpty(this.PanelName))
        {
            UIManager.Instance.AddPanelAnimationRelation(PanelName, this);
        }
    }

    void Start()
    {

    }

    /// <summary>
    /// 是否播放打开动画
    /// </summary>
    public bool IsPlayOpenAnimation
    {
        get { return this.PlayOpenAnimation; }
    }

    /// <summary>
    /// 是否播放关闭动画
    /// </summary>
    public bool IsPlayCloseAnimation
    {
        get { return this.PlayCloseAnimation; }
    }

    /// <summary>
    /// 是否播放完毕
    /// </summary>
    public bool IsEnd { get; set; }

    /// <summary>
    /// 是启用
    /// </summary>
    public bool Enabled
    {
        get { return this.gameObject.activeSelf && this.enabled; }
        set { this.enabled = value; }
    }

    /// <summary>
    /// 开始播放动画
    /// </summary>
    /// <param Name="callback">动画完成的回调函数</param>
    public void DoOpen(Action callback = null)
    {
        Stop();

        this.m_Callback = callback;

        this.gameObject.transform.localScale = FromScale;
        this.m_Tweener = this.gameObject.transform.DOScale(Vector3.one, OpenDuration);
        this.m_Tweener.SetDelay(OpenDelay);
        this.m_Tweener.SetEase(OpenEase);
        this.m_Tweener.OnComplete(OnCompleteHandler);
        this.m_Tweener.PlayForward();
    }



    /// <summary>
    /// 开始播放关闭界面动画
    /// </summary>
    /// <param Name="callback">动画完成的回调函数</param>
    public void DoClose(Action callback = null)
    {
        Stop();

        this.m_Callback = callback;


        this.m_Tweener = this.gameObject.transform.DOScale(FromScale, CloseDuration);
        this.m_Tweener.SetDelay(CloseDelay);
        this.m_Tweener.SetEase(CloseEase);
        this.m_Tweener.OnComplete(OnCompleteHandler);
        this.m_Tweener.PlayForward();
    }

    /// <summary>
    /// 单个动画播放完毕
    /// </summary>
    private void OnCompleteHandler()
    {
        this.m_Tweener.Kill();

        AnimationDoneHandler();
    }

    /// <summary>
    /// 动画播放完毕的回调
    /// </summary>
    private void AnimationDoneHandler()
    {
        Stop();

        Action callback = this.m_Callback;
        this.m_Callback = null;
        if (callback != null)
        {
            callback();
        }
    }

    /// <summary>
    /// 停止播放动画
    /// </summary>
    /// <param Name="isReset">是否重置物体位置</param>
    public void Stop(bool isReset = false)
    {
        this.m_Tweener.Kill(isReset);
    }
}