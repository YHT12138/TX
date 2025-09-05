using System;
using System.Collections.Generic;

public class EventListener<T> : BaseClass, IEventListener<T>
{
    /// <summary>
    /// 事件侦听库
    /// </summary>
    private Dictionary<T, List<Action<IEventListener<T>, object>>> m_Store = new Dictionary<T, List<Action<IEventListener<T>, object>>>();

    /// <summary>
    /// 添加事件侦听器
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="handler">函数</param>
    public void AddEventListener(T type, Action<IEventListener<T>, object> handler)
    {
        if (!this.m_Store.ContainsKey(type))
            this.m_Store.Add(type, new List<Action<IEventListener<T>, object>>());


        List<Action<IEventListener<T>, object>> handlerList = this.m_Store[type];
        if (!handlerList.Contains(handler))
        {
            handlerList.Add(handler);
        }
    }

    /// <summary>
    /// 移除事件侦听器
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="handler">函数</param>
    public void RemoveEventListener(T type, Action<IEventListener<T>, object> handler)
    {
        if (this.m_Store.ContainsKey(type))
        {
            List<Action<IEventListener<T>, object>> handlerList = this.m_Store[type];
            if (handlerList.Contains(handler))
            {
                handlerList.Remove(handler);
            }
        }
    }

    /// <summary>
    /// 清理所有侦听器
    /// </summary>
    public void ClearEventListener()
    {
        this.m_Store.Clear();
    }

    /// <summary>
    /// 派发事件
    /// </summary>
    /// <param Name="type">事件类型</param>
    /// <param Name="args">事件类型</param>
    public void DispatchEvent(T type, params object[] args)
    {
        if (this.m_Store.ContainsKey(type))
        {
            List<Action<IEventListener<T>, object>> handlerList = this.m_Store[type];
            if (handlerList.Count > 0)
            {
                object callArgs = null;
                if (args.Length > 0)
                {
                    if (args.Length > 1)
                        callArgs = args; 
                    else
                        callArgs = args[0];
                }

                for (int i = 0; i < handlerList.Count; i++)
                {
                    handlerList[i](this, callArgs);
                }
            }
        }
    }
}