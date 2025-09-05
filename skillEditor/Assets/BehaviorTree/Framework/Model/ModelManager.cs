using System.Collections.Generic;

public class ModelManager : Singleton<ModelManager>
{
    private List<IModule> models = new List<IModule>();

    /// <summary>
    /// 添加模块控制
    /// </summary>
    /// <param Name="module"></param>
    public void AddModel(IModule module)
    {
        if (!models.Contains(module))
        {
            models.Add(module);
        }
    }

    /// <summary>
    /// 移除模块控制
    /// </summary>
    /// <param Name="module"></param>
    public void DelModel(IModule module)
    {
        if (models.Contains(module))
        {
            models.Remove(module);
        }
    }

    /// <summary>
    /// 初始化数据
    /// </summary>
    public void InitModelCacheData()
    {
        for (int i = 0; i < models.Count; i++)
        {
            models[i].InitModelCacheData();
        }
    }

    /// <summary>
    /// 保存模块数据
    /// </summary>
    public void SaveModelCacheData()
    {
        for (int i = 0; i < models.Count; i++)
        {
            models[i].SaveCacheData();
        }
    }

    /// <summary>
    /// 清理所有模块的缓存
    /// </summary>
    public void ClearModelCache()
    {
        for (int i = 0; i < models.Count; i++)
        {
            models[i].ClearCacheData();
        }
    }
}