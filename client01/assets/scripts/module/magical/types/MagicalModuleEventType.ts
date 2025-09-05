export enum MagicalModuleEventType {
    /**武器列表更新 */
    MagicalListUpdate,
    /**英雄穿戴武器列表更新 */
    HeroMagicalListUpdate,
    /**武器道具列表更新 */
    MagicalItemListUpdate,
    /**积分领取 */
    MagicStarHandBookPoint,

    /**武器改造升级 */
    MagicalTransformUpLevel,
    /**武器改造升阶 */
    MagicalTransformUpSection,
    /**武器改造升大阶段 */
    MagicalTransformUpBigSection,
    /**武器改造重生 */
    MagicalTransformReset,
    /**武器改造重生预览 */
    MagicalTransformResetPreview,

    magicalAwakeLevel,

    magicalAwakeSkill,

}



export enum magicAwakeType {
    /**属性提升 */
    attrUp = 1,
    /**获取技能，选择技能 */
    skillChoose = 2,
    /**技能提升 */
    skillUp = 3,
    /**满级了 */
    max = 4,

    /**技能和属性都提升 */
    skillUPAndAttUp = 5
}