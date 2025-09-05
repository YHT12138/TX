/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-23 21:41:52
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-25 17:03:20
 */
export enum BattleModuleEventType {
    ReceiveNewBattle,
    ReciveRepoetRes,

    BattleViewOpen, // 战斗界面打开之前
    BattleViewClose, // 战斗结算界面即将关闭之前
    BattleDataRemoved, //移除战斗
    // 打开自定义奖励界面
    CustomResultView, 
    // boss展示界面关闭
    BossDescViewClose,
    
    // 一场战斗播完
    OneBattleOver,
    // 关闭战斗结算界面
    ForceCloseBattleResultView,
}