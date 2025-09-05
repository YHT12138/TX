export enum AbattoirStatus {
    UnOpen,
    UnStart,
    UnInit,
    UnMatch,
    Challenge,
    SelectHero,
    Account,
}

export enum AbattoirProxyCallEnum {
    /**天命交换技能 */
    SwapDestinySkill = 'SwapDestinySkill',
    /**天命穿戴技能 */
    PutOnDestinySkill = 'PutOnDestinySkill',
    /**天命卸下技能 */
    PutDownDestinySkill = 'PutDownDestinySkill',
    /**天命更新阵上技能 */
    UpdateDestinySkill = 'PutDownDestinySkill',
}