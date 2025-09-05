using System;

public interface IStageLoader
{

    bool IsLoaded { get; }

    /// <summary>
    /// 开始进入场景
    /// </summary>
    /// <param Name="name"></param>
    /// <param Name="callback"></param>
    void Enter(string name, Action callback);


    /// <summary>
    /// 离开场景
    /// </summary>
    void Exit();
}