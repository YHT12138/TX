export enum SummonerModuleEventType {
    /**主公信息更新 */
    SummonerInfoUpdate,
    /**主公战斗技能更新 */
    SummonerBattleSkillUpdate,
    /**主角皮肤激活 */
    SummonerSkinActive,
    /**主角皮肤穿戴 */
    SummonerSkinPutOn,

    /**更换技能接口返回 */
    ChangeDestinyFormationRResponse,
    /**激活天命接口返回 */
    ActivateDestinyRResponse,

    /**图鉴积分回调 */
    SkinStarHandBookPoint,


    /**主角称号穿戴 */
    SummonerTittlePutOn,

    /**主角称号激活 */
    SummonerTittleAct,

    /**称号过期 */
    SummonerTittlePass
}