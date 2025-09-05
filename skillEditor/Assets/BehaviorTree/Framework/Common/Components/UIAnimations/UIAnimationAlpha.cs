using System;
using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;
using UnityEngine.UI;

public class UIAnimationAlpha : MonoBehaviour, IUIAnimation
{
    public string PanelName;
    public float FromAlpha = 0;
    public float ToAlpha = 1;
    public Ease OpenEase = Ease.OutCirc;
    public float OpenDuration = 0.3f;
    public float OpenDelay = 0;
    public Ease CloseEase = Ease.InCirc;
    public float CloseDuration = 0.2f;
    public float CloseDelay = 0;
    public bool PlayOpenAnimation = true;
    public bool PlayCloseAnimation = true;


    private List<Tweener> m_Tweeners = new List<Tweener>();
    private RawImage[] m_RawImageList;
    private Image[] m_ImageList;
    private SpriteRenderer[] m_SpriteList;
    private Action m_Callback;
    private int m_MaxAnimation;
    private bool m_IsInit = false;

    void Awake()
    {
        if (!string.IsNullOrEmpty(this.PanelName))
        {
            UIManager.Instance.AddPanelAnimationRelation(PanelName, this);
        }
    }

    void Start()
    {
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

        if (!this.m_IsInit)
            return;


        this.m_RawImageList = this.gameObject.GetComponentsInChildren<RawImage>();
        this.m_ImageList = this.gameObject.GetComponentsInChildren<Image>();
        this.m_SpriteList = this.gameObject.GetComponentsInChildren<SpriteRenderer>();

        m_MaxAnimation = 0;
        m_MaxAnimation += this.m_RawImageList.Length;
        m_MaxAnimation += this.m_ImageList.Length;
        m_MaxAnimation += this.m_SpriteList.Length;

        for (int i = 0; i < this.m_RawImageList.Length; i++)
        {
            RawImage rawImage = this.m_RawImageList[i];
            rawImage.color = new Color(rawImage.color.r, rawImage.color.g, rawImage.color.b, FromAlpha);
            Tweener tweener = rawImage.DOFade(ToAlpha, OpenDuration);
            tweener.SetDelay(OpenDelay);
            tweener.SetEase(OpenEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }

        for (int i = 0; i < this.m_ImageList.Length; i++)
        {
            Image image = this.m_ImageList[i];
            image.color = new Color(image.color.r, image.color.g, image.color.b, FromAlpha);
            Tweener tweener = image.DOFade(ToAlpha, OpenDuration);
            tweener.SetDelay(OpenDelay);
            tweener.SetEase(OpenEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }

        for (int i = 0; i < this.m_SpriteList.Length; i++)
        {
            SpriteRenderer sRenderer = this.m_SpriteList[i];
            sRenderer.color = new Color(sRenderer.color.r, sRenderer.color.g, sRenderer.color.b, FromAlpha);
            Tweener tweener = sRenderer.DOFade(ToAlpha, OpenDuration);
            tweener.SetDelay(OpenDelay);
            tweener.SetEase(OpenEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }
    }



    /// <summary>
    /// 开始播放关闭界面动画
    /// </summary>
    /// <param Name="callback">动画完成的回调函数</param>
    public void DoClose(Action callback = null)
    {
        Stop();

        this.m_Callback = callback;


        this.m_RawImageList = this.gameObject.GetComponentsInChildren<RawImage>();
        this.m_ImageList = this.gameObject.GetComponentsInChildren<Image>();
        this.m_SpriteList = this.gameObject.GetComponentsInChildren<SpriteRenderer>();

        this.m_MaxAnimation = 0;
        this.m_MaxAnimation += this.m_RawImageList.Length;
        this.m_MaxAnimation += this.m_ImageList.Length;
        this.m_MaxAnimation += this.m_SpriteList.Length;

        for (int i = 0; i < this.m_RawImageList.Length; i++)
        {
            RawImage rawImage = this.m_RawImageList[i];
            Tweener tweener = rawImage.DOFade(FromAlpha, CloseDuration);
            tweener.SetDelay(CloseDelay);
            tweener.SetEase(CloseEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }

        for (int i = 0; i < this.m_ImageList.Length; i++)
        {
            Image image = this.m_ImageList[i];
            image.color = new Color(image.color.r, image.color.g, image.color.b, FromAlpha);
            Tweener tweener = image.DOFade(FromAlpha, CloseDuration);
            tweener.SetDelay(CloseDelay);
            tweener.SetEase(CloseEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }

        for (int i = 0; i < this.m_SpriteList.Length; i++)
        {
            SpriteRenderer sRenderer = this.m_SpriteList[i];
            sRenderer.color = new Color(sRenderer.color.r, sRenderer.color.g, sRenderer.color.b, FromAlpha);
            Tweener tweener = sRenderer.DOFade(FromAlpha, CloseDuration);
            tweener.SetDelay(CloseDelay);
            tweener.SetEase(CloseEase);
            tweener.OnComplete(OnCompleteHandler);
            tweener.PlayForward();

            this.m_Tweeners.Add(tweener);
        }
    }

    /// <summary>
    /// 单个动画播放完毕
    /// </summary>
    private void OnCompleteHandler()
    {
        m_MaxAnimation--;
        if (m_MaxAnimation > 0)
        {
            return;
        }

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
        if (m_Tweeners != null && m_Tweeners.Count > 0)
        {
            for (int i = 0; i < m_Tweeners.Count; i++)
            {
                Tweener tweener = m_Tweeners[i];
                tweener.Kill(isReset);
            }
            m_Tweeners.Clear();
        }

        m_MaxAnimation = 0;
    }
}