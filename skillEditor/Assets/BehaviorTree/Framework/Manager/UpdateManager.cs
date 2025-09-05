using System.Collections.Generic;
using UnityEngine;

public class UpdateManager : Singleton<UpdateManager>
{
    //需要更新的对象库
    private List<IFixedUpdate> m_FixedUpdateList = new List<IFixedUpdate>(32);
    private List<IFixedUpdate> m_FixedUpdateCalledList = new List<IFixedUpdate>(32);

    //需要更新的对象库
    private List<IForceFixedUpdate> m_ForceFixedUpdateList = new List<IForceFixedUpdate>(32);
    private List<IForceFixedUpdate> m_ForceFixedUpdateCalledList = new List<IForceFixedUpdate>(32);

    //需要更新的对象库
    private List<IUpdate> m_UpdateList = new List<IUpdate>(256);
    private List<IUpdate> m_UpdateCalledList = new List<IUpdate>(256);

    //需要更新的对象库
    private List<IForceUpdate> m_ForceUpdateList = new List<IForceUpdate>(32);
    private List<IForceUpdate> m_ForceUpdateCalledList = new List<IForceUpdate>(32);

    //需要更新的对象库
    private List<ILateUpdate> m_LateUpdateList = new List<ILateUpdate>(256);
    private List<ILateUpdate> m_LateUpdateCalledList = new List<ILateUpdate>(256);

    //需要更新的对象库
    private List<IForceLateUpdate> m_ForceLateUpdateList = new List<IForceLateUpdate>(32);
    private List<IForceLateUpdate> m_ForceLateUpdateCalledList = new List<IForceLateUpdate>(32);

    //需要更新的辅助对象库
    private List<IDrawGizmos> m_DrawGizmosList = new List<IDrawGizmos>(256);
    private List<IDrawGizmos> m_DrawGizmosCalledList = new List<IDrawGizmos>(256);

    //列表是否变更
    private bool m_IsFixedUpdateRemove = false;
    //列表是否变更
    private bool m_IsForceFixedUpdateRemove = false;
    //列表是否变更
    private bool m_IsUpdateRemove = false;
    //列表是否变更
    private bool m_IsForceUpdateRemove = false;
    //列表是否变更
    private bool m_IsForceLateUpdateRemove = false;
    //列表是否变更
    private bool m_IsLateUpdateRemove = false;
    //列表是否变更
    private bool m_IsDrawGizmosRemove = false;

    private bool m_IsRunning = true;

    private float m_TimeScale = 1;

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnFixedUpdate(float deltaTime)
    {
        OnForceFixedUpdate(deltaTime);

        if (!this.m_IsRunning)
            return;

        this.m_IsFixedUpdateRemove = false;

        int len = this.m_FixedUpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IFixedUpdate handler = this.m_FixedUpdateList[i];
            if (!this.m_FixedUpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_FixedUpdateCalledList.Add(handler);

                handler.OnFixedUpdate(deltaTime);
            }

            if (this.m_IsFixedUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsFixedUpdateRemove)
            //重新调用一次
            OnFixedUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_FixedUpdateCalledList.Clear();
    }

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnForceFixedUpdate(float deltaTime)
    {
        this.m_IsForceFixedUpdateRemove = false;

        int len = this.m_ForceFixedUpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IForceFixedUpdate handler = this.m_ForceFixedUpdateList[i];
            if (!this.m_ForceFixedUpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_ForceFixedUpdateCalledList.Add(handler);

                handler.OnFixedUpdate(deltaTime);
            }

            if (this.m_IsForceFixedUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsForceFixedUpdateRemove)
            //重新调用一次
            OnForceFixedUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_ForceFixedUpdateCalledList.Clear();
    }

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnUpdate(float deltaTime)
    {
        OnForceUpdate(deltaTime);
        if (!this.m_IsRunning)
            return;

        this.m_IsUpdateRemove = false;

        int len = this.m_UpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IUpdate handler = this.m_UpdateList[i];
            if (!this.m_UpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_UpdateCalledList.Add(handler);

                if (handler != null)
                    handler.OnUpdate(deltaTime);
            }

            if (this.m_IsUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsUpdateRemove)
            //重新调用一次
            OnUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_UpdateCalledList.Clear();
    }

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnForceUpdate(float deltaTime)
    {
        this.m_IsForceUpdateRemove = false;

        int len = this.m_ForceUpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IForceUpdate handler = this.m_ForceUpdateList[i];
            if (!this.m_ForceUpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_ForceUpdateCalledList.Add(handler);

                if (handler != null)
                    handler.OnUpdate(deltaTime);
            }

            if (this.m_IsForceUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsForceUpdateRemove)
            //重新调用一次
            OnForceUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_ForceUpdateCalledList.Clear();
    }

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnLateUpdate(float deltaTime)
    {
        OnForceLateUpdate(deltaTime);

        if (!this.m_IsRunning)
            return;

        this.m_IsLateUpdateRemove = false;

        int len = this.m_LateUpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            ILateUpdate handler = this.m_LateUpdateList[i];
            if (!this.m_LateUpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_LateUpdateCalledList.Add(handler);

                if (handler != null)
                    handler.OnLateUpdate(deltaTime);
            }

            if (this.m_IsLateUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsLateUpdateRemove)
            //重新调用一次
            OnLateUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_LateUpdateCalledList.Clear();
    }

    /// <summary>
    /// 更新数据
    /// </summary>
    public void OnForceLateUpdate(float deltaTime)
    {
        this.m_IsForceLateUpdateRemove = false;

        int len = this.m_ForceLateUpdateList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IForceLateUpdate handler = this.m_ForceLateUpdateList[i];
            if (!this.m_ForceLateUpdateCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_ForceLateUpdateCalledList.Add(handler);

                if (handler != null)
                    handler.OnLateUpdate(deltaTime);
            }

            if (this.m_IsForceLateUpdateRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsForceLateUpdateRemove)
            //重新调用一次
            OnForceLateUpdate(deltaTime);
        else
            //清空已调用列表
            this.m_ForceLateUpdateCalledList.Clear();
    }


    public void OnDrawGizmos()
    {
#if UNITY_EDITOR
        this.m_IsDrawGizmosRemove = false;

        int len = this.m_DrawGizmosList.Count - 1;
        for (int i = len; i >= 0; i--)
        {
            IDrawGizmos handler = this.m_DrawGizmosList[i];
            if (!this.m_DrawGizmosCalledList.Contains(handler))
            {
                //将调用过的方法放到池子中
                this.m_DrawGizmosCalledList.Add(handler);

                if (handler != null)
                    handler.OnDrawGizmos();
            }

            if (this.m_IsDrawGizmosRemove)
            {
                //过程中有对象被删除,忽略后续处理
                break;
            }
        }

        if (this.m_IsDrawGizmosRemove)
            //重新调用一次
            OnDrawGizmos();
        else
            //清空已调用列表
            this.m_DrawGizmosCalledList.Clear();
#endif
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    public void AddHandler(IMonoHandler handler)
    {
        if (handler is IFixedUpdate)
        {
            AddHandler((IFixedUpdate)handler);
        }

        if (handler is IForceFixedUpdate)
        {
            AddHandler((IForceFixedUpdate)handler);
        }

        if (handler is IUpdate)
        {
            AddHandler((IUpdate) handler);
        }

        if (handler is IForceUpdate)
        {
            AddHandler((IForceUpdate)handler);
        }

        if (handler is ILateUpdate)
        {
            AddHandler((ILateUpdate)handler);
        }

        if (handler is IForceLateUpdate)
        {
            AddHandler((IForceLateUpdate)handler);
        }

#if UNITY_EDITOR
        if (handler is IDrawGizmos)
        {
            AddHandler((IDrawGizmos)handler);
        }
#endif

    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IFixedUpdate handler)
    {
        if (this.m_FixedUpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_FixedUpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IForceFixedUpdate handler)
    {
        if (this.m_ForceFixedUpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_ForceFixedUpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IUpdate handler)
    {
        if (this.m_UpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_UpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IForceUpdate handler)
    {
        if (this.m_ForceUpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_ForceUpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(ILateUpdate handler)
    {
        if (this.m_LateUpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_LateUpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IForceLateUpdate handler)
    {
        if (this.m_ForceLateUpdateList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_ForceLateUpdateList.Add(handler);
    }

    /// <summary>
    /// 添加响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void AddHandler(IDrawGizmos handler)
    {
        if (this.m_DrawGizmosList.Contains(handler))
        {
            //LogMgr.Instance.LogWarning("添加的响应对象已存在。");
            return;
        }

        this.m_DrawGizmosList.Add(handler);
    }


    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    public void RemoveHandler(IMonoHandler handler)
    {
        if (handler is IFixedUpdate)
        {
            RemoveHandler((IFixedUpdate)handler);
        }

        if (handler is IForceFixedUpdate)
        {
            RemoveHandler((IForceFixedUpdate)handler);
        }

        if (handler is IUpdate)
        {
            RemoveHandler((IUpdate)handler);
        }

        if (handler is IForceUpdate)
        {
            RemoveHandler((IForceUpdate)handler);
        }

        if (handler is ILateUpdate)
        {
            RemoveHandler((ILateUpdate)handler);
        }

        if (handler is IForceLateUpdate)
        {
            RemoveHandler((IForceLateUpdate)handler);
        }

#if UNITY_EDITOR
        if (handler is IDrawGizmos)
        {
            RemoveHandler((IDrawGizmos)handler);
        }
#endif
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IFixedUpdate handler)
    {
        if (!this.m_FixedUpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_FixedUpdateList.Remove(handler);
        this.m_IsFixedUpdateRemove = true;
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IForceFixedUpdate handler)
    {
        if (!this.m_ForceFixedUpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_ForceFixedUpdateList.Remove(handler);
        this.m_IsForceFixedUpdateRemove = true;
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IUpdate handler)
    {
        if (!this.m_UpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_UpdateList.Remove(handler);
        this.m_IsUpdateRemove = true;
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IForceUpdate handler)
    {
        if (!this.m_ForceUpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_ForceUpdateList.Remove(handler);
        this.m_IsForceUpdateRemove = true;
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(ILateUpdate handler)
    {
        if (!this.m_LateUpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_LateUpdateList.Remove(handler);
        this.m_IsLateUpdateRemove = true;
    }

    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IForceLateUpdate handler)
    {
        if (!this.m_ForceLateUpdateList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_ForceLateUpdateList.Remove(handler);
        this.m_IsForceLateUpdateRemove = true;
    }


    /// <summary>
    /// 移除响应对象
    /// </summary>
    /// <param Name="handler"></param>
    private void RemoveHandler(IDrawGizmos handler)
    {
        if (!this.m_DrawGizmosList.Contains(handler))
        {
            //需要移除的响应对象不存在，忽略处理
            return;
        }

        this.m_DrawGizmosList.Remove(handler);
        this.m_IsDrawGizmosRemove = true;
    }


    /// <summary>
    /// 是否存在响应器
    /// </summary>
    /// <param Name="handler"></param>
    /// <returns></returns>
    public bool HasHandler(IUpdate handler)
    {
        return this.m_UpdateList.Contains(handler);
    }

    /// <summary>
    /// 是否存在响应器
    /// </summary>
    /// <param Name="handler"></param>
    /// <returns></returns>
    public bool HasHandler(ILateUpdate handler)
    {
        return this.m_LateUpdateList.Contains(handler);
    }

    /// <summary>
    /// 是否存在响应器
    /// </summary>
    /// <param Name="handler"></param>
    /// <returns></returns>
    public bool HasHandler(IDrawGizmos handler)
    {
        return this.m_DrawGizmosList.Contains(handler);
    }

    public void Pause()
    {
        this.m_IsRunning = false;
    }

    public void Resume()
    {
        this.m_IsRunning = true;

        Time.timeScale = this.TimeScale;
    }

    public float TimeScale
    {
        get { return this.m_TimeScale; }
        set
        {
            this.m_TimeScale = value;
            Time.timeScale = this.m_TimeScale;
        }
    }
}
