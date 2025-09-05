using System;

public interface IEventListener<T>
{
    /// <summary>
    /// 添加事件侦听器
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="handler">函数</param>
    void AddEventListener(T type, Action<IEventListener<T>, object> handler);

    /// <summary>
    /// 移除事件侦听器
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="handler">函数</param>
    void RemoveEventListener(T type, Action<IEventListener<T>, object> handler);

    /// <summary>
    /// 清理所有侦听器
    /// </summary>
    void ClearEventListener();

    /// <summary>
    /// 派发事件
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="args">事件类型</param>
    void DispatchEvent(T type, params object[] args);
}