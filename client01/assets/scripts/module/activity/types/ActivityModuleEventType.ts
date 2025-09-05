/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-15 16:46:08
 * @LastEditors: yf
 * @LastEditTime: 2022-07-01 21:01:14
 */
export enum ActivityModuleEventType {
    INFO_UPDATE,   //活动基础信息更新
    INFOS_UPDATE,  //大批活动基础信息更新
    DATA_UPDATE,  //活动数据更新
    ON_OPE_CB,  //操作回调
    SHOW_TRIGGER_GIFT,  //弹出触发礼包界面
    CHANGE_ENTR_BG_COLOR,  //切换入口界面背景颜色
    UPDATE_ENTR_VIEW,  //刷新界面
    // LIST_SCROLL,//列表滚动
    /**抽奖中不允许离开界面 */
    BLOCkVIEW,

    /**挡住底部list，不允许点击和离开 */
    BLOCkVIEW_LIST,

    /**刷新顶部道具 */
    UPDATE_TOP_RESOURCE_BAR,

    BATTLE_START,
    BATTLE_END,
}