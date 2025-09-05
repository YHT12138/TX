export enum BattleFormationModuleEventType {
    /**队伍信息更新 */
    BattleFormationInfoUpdate,
    /**模块使用队伍信息更新 */
    ModuleTeamInfoUpdate,

    /**关闭多队伍卡械选择界面 */
    CloseArtifactSelectView,
    /**关闭多队伍护身符选择界面 */
    CloseRuneSelectView,

    /**修改队伍信息接口回调 */
    ModifyBattleFormationTeamRResponse,
}