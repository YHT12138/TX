using System;
using System.Collections.Generic;
using UnityEngine;

public class StageManager : Singleton<StageManager>
{
    private IStageLoader m_CurStage;

    private StageType m_CurStageType = StageType.Entry;
    /// <summary>
    /// 当前的场景类型
    /// </summary>
    public StageType CurStageType {get { return this.m_CurStageType; } }
    

    private Dictionary<StageType, IStageLoader> m_StageDic = new Dictionary<StageType, IStageLoader>();

    public void AddStageLoader(StageType type, IStageLoader loader)
    {
        if (!this.m_StageDic.ContainsKey(type))
            this.m_StageDic.Add(type, loader);
    }


    public bool ChangeStage(StageType type, Action callback = null)
    {
        if (this.m_CurStage != null)
        {
            this.m_CurStage.Exit();
            this.m_CurStage = null;
        }

        this.m_StageDic.TryGetValue(type, out this.m_CurStage);

        if (this.m_CurStage == null)
        {
            Debug.LogWarning("切换场景失败，不存在对应的场景："+ type.ToString());
            return false;
        }

        if (this.m_CurStage != null)
        {
            this.m_CurStage.Enter(type.ToString(), callback);

            this.m_CurStageType = type;
        }

        return true;
    }
}
