export enum GuildFortressModuleEventType {
    /**玩法状态变更 */
    GameStateChange,
    /**公会报名状态变更 */
    GuildRegisterChange,
    /**轮次信息更新 */
    RoundInfoUpdate,
    /**战场id更新 */
    WarFieldIdUpdate,
    /**报名公会列表更新 */
    RegisterGuildListUpdate,
    /**个人参战状态变更 */
    PlayerRegisterChange,
    /**战斗类型更新 */
    FightTypeUpdate,
    /**自动报名状态更新 */
    AutoCheckInStateUpdate,
    /**战场开启状态更新 */
    WarOpenStateUpdate,

    /**公会详情接口返回 */
    GetGuildMembersRResponse,

    /**战斗结果下推 */
    warResultPush,

    /**排行榜数据返回 */
    GuildFortressRankDataReturn,

    /**获取战报 */
    GetWarReportInfoList,
    /**赛程 */
    GetPreViewInfo,

    /**获取历史战报 */
    GetWarReportInfoListHistory,

    /**获取个人战报 */
    GetWarReportInfoPerson,
}