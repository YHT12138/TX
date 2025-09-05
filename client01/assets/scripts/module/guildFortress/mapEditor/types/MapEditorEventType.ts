export enum MapEditorEventType {
    //地图加载完毕
    MapLoadComplete,
    //取消选择
    CancelSelect,
    //遮挡显示更新
    BlockVisibleUpdate,
    //位置更新
    TilePositionUpdate,
    //地图名更新
    MapNameUpdate,
    //画笔更新
    BurshUpdate,
    // 添加或删除建筑
    AddOrDeleteBuild,
}