using System;
using UnityEngine;

public interface IPanel : IComparable<IPanel>
{
    /// <summary>
    /// 显示对象
    /// </summary>
    GameObject DisplayObject { get; set; }

    /// <summary>
    /// 是否已初始化
    /// </summary>
    bool IsInit { get; set; }

    /// <summary>
    /// 界面排序
    /// </summary>
    int LayerSort { get; set; }

    /// <summary>
    /// 正在播放关闭动画
    /// </summary>
    bool IsPlayingUiAnimation { get; set; }

    /// <summary>
    /// 绑定动画关系
    /// </summary>
    /// <param Name="animation"></param>
    void BindAnimation(IUIAnimation animation);

    /// <summary>
    /// 初始化显示对象
    /// </summary>
    /// <param Name="uiType"></param>
    void Init(Type uiType);

    /// <summary>
    /// 重置布局
    /// </summary>
    void ResetLayout();

    /// <summary>
    /// 执行打开窗口
    /// </summary>
    /// <param Name="arg">打开参数</param>
    void Open(object[] arg = null);

    /// <summary>
    /// 执行关闭窗口
    /// </summary>
    /// <param Name="isDestroy">是否销毁</param>
    void Close(bool isDestroy);

    /// <summary>
    /// 显示窗口
    /// </summary>
    void Show();

    /// <summary>
    /// 隐藏窗口
    /// </summary>
    void Hide();

    /// <summary>
    /// 获取UI中指定的元素
    /// </summary>
    /// <param Name="name"></param>
    /// <returns></returns>
    GameObject GetElm(string name);

    /// <summary>
    /// 播放关闭窗口动画，完成后将会自动执行关闭窗口
    /// </summary>
    /// <param Name="isDestroy">是否销毁</param>
    void PlayCloseAnimation(bool isDestroy);

    /// <summary>
    /// 播放界面动画
    /// </summary>
    void PlayOpenAnimation();

    /// <summary>
    /// 停止所有界面的动画
    /// </summary>
    /// <param Name="isDestroy">是否销毁</param>
    void StopPanelAnimation(bool isDestroy);

    /// <summary>
    /// 获取预制体的资源名
    /// </summary>
    /// <returns></returns>
    string GetPrefabName();

    /// <summary>
    /// 锁定摄像机
    /// </summary>
    bool IsLockCamera { get; }

    /// <summary>
    /// 暂停时间
    /// </summary>
    bool IsPauseTime { get; }

    /// <summary>
    /// 销毁窗口
    /// </summary>
    void Dispose();
}