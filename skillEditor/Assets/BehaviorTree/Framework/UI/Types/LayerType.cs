// 这里的枚举值定义是有意义的，用来做各个类型的排序取值范围
// 注意SortingOrder的取值范围是 -32768 to 32767

/// <summary>
/// 窗口类型的定义
/// </summary>
public enum LayerType
{
    FullScreen = 0,
    Menu = 1000,
    StatePanel = 2000,
    PopPanel = 3000,
    Guide = 4000,
    Loading = 5000,
    Tooltip = 6000,
    PopTips = 6000,
    Post = 7000,
}

