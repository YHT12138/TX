using System;
using UnityEngine;
using UnityEngine.SceneManagement;

public abstract class BaseStage : IStageLoader, IForceLateUpdate
{
    protected string m_Name;
    protected Action m_Callback;
    protected bool m_IsLoaded = false;
    /// <summary>
    /// 是否加载完成
    /// </summary>
    public bool IsLoaded { get { return this.m_IsLoaded; } }
    /// <summary>
    /// 异步加载对象
    /// </summary>
    protected AsyncOperation m_AsyncOperation;



    /// <summary>
    /// 开始进入场景
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="callback"></param>
    public virtual void Enter(string name, Action callback)
    {
        this.m_Name = name;
        this.m_Callback = callback;
        this.m_AsyncOperation = SceneManager.LoadSceneAsync(this.m_Name);
        UpdateManager.Instance.AddHandler(this);
    }


    /// <summary>
    /// 更新函数
    /// </summary>
    /// <param Name="deltaTime"></param>
    public virtual void OnLateUpdate(float deltaTime)
    {
        if (!this.m_IsLoaded)
        {
            //场景未加载完成
            if (this.m_AsyncOperation == null)
            {
                return;
            }

            ProgressHandler(this.m_AsyncOperation.progress);


            if (this.m_AsyncOperation.isDone)
            {
                this.m_IsLoaded = true;
                this.m_AsyncOperation = null;
                LoadCompleteHandler();
            }
        }
    }

    /// <summary>
    /// 场景加载过程中的响应
    /// </summary>
    /// <param Name="progress"></param>
    protected abstract void ProgressHandler(float progress);

    /// <summary>
    /// 场景加载完成
    /// </summary>
    protected virtual void LoadCompleteHandler()
    {
        UpdateManager.Instance.RemoveHandler(this);

        if (this.m_Callback != null)
        {
            Action callback = this.m_Callback;
            this.m_Callback = null;
            callback();
        }
    }

    /// <summary>
    /// 离开场景
    /// </summary>
    public virtual void Exit()
    {
        this.m_IsLoaded = false;
        this.m_AsyncOperation = null;

        //SceneManager.UnloadSceneAsync(SceneManager.GetActiveScene());

        //一般在切换场景时清理资源
        //这个函数开销较大
        UnityEngine.Resources.UnloadUnusedAssets();
    }
}