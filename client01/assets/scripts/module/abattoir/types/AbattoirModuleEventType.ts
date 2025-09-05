export enum AbattoirModuleEventType {
    /**次数信息更新 */
    CountInfoUpdate,
    /**挑战信息更新 */
    ChanllengeInfoUpdate,
    /**自身信息更新 */
    SlefInfoUpdate,
    /**挑战目标信息更新 */
    TargetInfoUpdate,
    /**刷新主界面 */
    RefreshMainView,

    /**战斗记录接口返回 */
    GetBattleRecordRResponse,
    /**战斗记录接口返回 */
    GetHeroDetailRResponse,
    /**选择英雄接口返回 */
    ChoseHeroRResponse,
    /**更换技能接口返回 */
    ChangeDestinyListRResponse,
}