export enum FishingEventType {
    // 渔场信息更新
    FishingInfoUpdate,
    // 水族馆更新
    FishingListUpdate,
    // 渔具信息更新
    FishEquipInfoUpdate,
    // 卖鱼结果更新
    FishingSellResultUpdate,
    // 钓鱼历史记录更新
    FishingHistoryUpdate,
    // 钓鱼水族箱升级成功
    FishingBoxLevelUpdate,
    // 钓鱼水族箱升级中
    FishingBoxLevelWaiting,
    // 钓鱼水族箱进度升级成功
    FishingBoxProgressUpdate,
    // 鱼饵更新
    FishingBaitUpdate,
    // 图鉴激活成功
    FishingHandBookUpdate,
    // debug信息更新
    FishingDebugInfoUpdate,
    // exp信息更新
    FishingExpInfoUpdate,
    // level信息更新
    FishingLevelInfoUpdate,
    // 换鱼结果更新
    FishingChangeResultUpdate,
    // 提交订单更新
    FishingCommitOrderSuccess,
    // 自动钓鱼变换
    FishingHostChange,
    // 选中图集章节
    FishingHandBookChapterSelected,
    // 领取图集进度奖励
    GetHandbookTargetRewardRResponse,
    // 查看过的鱼的数据更新
    FishLookOverFishUpdate,
    // 钓鱼状态更新
    FishingStatueUpdate,
    // 钓鱼更新
    FishBaitUpdate,

    //体力刷新
    FishingPowerInfoUpdate,
}