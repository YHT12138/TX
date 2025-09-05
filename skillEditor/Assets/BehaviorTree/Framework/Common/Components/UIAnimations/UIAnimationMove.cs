using System;
using DG.Tweening;
using UnityEngine;

public class UIAnimationMove : MonoBehaviour, IUIAnimation
{
    public string PanelName;
    private Tweener m_Tweener;
    public Vector2 FromPositionOffset = Vector2.zero;
    public Vector2 ToPositionOffset = Vector2.zero;
    public Ease OpenEase = Ease.OutCirc;
    public float OpenDuration = 0.3f;
    public float OpenDelay = 0;
    public Ease CloseEase = Ease.InCirc;
    public float CloseDuration = 0.2f;
    public float CloseDelay = 0;
    public bool PlayOpenAnimation = true;
    public bool PlayCloseAnimation = true;

    private Vector2 m_FromPosition = Vector2.zero;
    private Vector2 m_ToPosition = Vector2.zero;
    private bool m_IsInit = false;
    private RectTransform m_RectTransform;

    private Action m_Callback;

    void Awake()
    {
        this.m_RectTransform = this.transform as RectTransform;
        if (!string.IsNullOrEmpty(this.PanelName))
        {
            UIManager.Instance.AddPanelAnimationRelation(PanelName, this);
        }
    }

    void Start()
    {
        this.m_FromPosition = this.m_RectTransform.anchoredPosition + FromPositionOffset;
        this.m_ToPosition = this.m_RectTransform.localPosition + new Vector3(ToPositionOffset.x, ToPositionOffset.y);
        this.m_IsInit = true;

        DoOpen(this.m_Callback);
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
        get { return this.gameObject.activeSelf && this.enabled;}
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

        if (!this.m_IsInit)
            return;

        this.m_RectTransform.anchoredPosition = this.m_FromPosition;
        this.m_Tweener = this.transform.DOLocalMove(this.m_ToPosition, OpenDuration);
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

        this.m_Tweener = this.transform.DOLocalMove(this.m_FromPosition, CloseDuration);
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
        if (this.m_Tweener != null)
        {
            this.m_Tweener.Kill(isReset);
            this.m_Tweener = null;
        }
    }
}