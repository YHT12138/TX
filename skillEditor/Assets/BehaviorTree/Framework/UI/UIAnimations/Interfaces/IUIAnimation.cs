using System;

public interface IUIAnimation
{

    /// <summary>
    /// 是否播放打开动画
    /// </summary>
    bool IsPlayOpenAnimation { get; }

    /// <summary>
    /// 是否播放关闭动画
    /// </summary>
    bool IsPlayCloseAnimation { get; }

    /// <summary>
    /// 是否播放结束
    /// </summary>
    bool IsEnd { get; }

    /// <summary>
    /// 动画是否启用
    /// </summary>
    bool Enabled { get; set; }

    /// <summary>
    /// 开始播放打开界面动画
    /// </summary>
    /// <param Name="callback">动画完成的回调函数</param>
    void DoOpen(Action callback = null);

    /// <summary>
    /// 开始播放关闭界面动画
    /// </summary>
    /// <param Name="callback">动画完成的回调函数</param>
    void DoClose(Action callback = null);


    /// <summary>
    /// 停止播放动画
    /// </summary>
    /// <param Name="isReset">是否重置物体位置</param>
    void Stop(bool isReset = false);
}