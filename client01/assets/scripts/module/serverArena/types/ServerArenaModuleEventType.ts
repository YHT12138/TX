export enum ServerArenaModuleEventType {
    /**跨服竞技场基础信息更新 */
    serverInfoUpdate,
    /**跨服竞技场挑战列表数据更新 */
    chalListUpdate,
    /**跨服竞技场战斗额外数据更新 */
    extInfoUpdate,
    /**跳过战斗数据更新 */
    skipBattleUpdate,
    /**参赛状态更新 */
    inWarStateUpdate,
    /**赛区类型更新 */
    warTypeUpdate,

    /**获取记录信息接口返回 */
    GetBattleRecordRResponse,
    /**刷新接口返回 */
    RefreshRResponse,
}