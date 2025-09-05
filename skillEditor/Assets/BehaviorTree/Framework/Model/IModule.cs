public interface IModule
{
    void InitModelCacheData();

    void SaveCacheData();

    void ClearCacheData();

    byte GetCode();
}