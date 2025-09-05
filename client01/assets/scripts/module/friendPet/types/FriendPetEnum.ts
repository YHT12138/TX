/**主人名字替换类型 */
export const MasterNameDecorateType = 1;
/**仆从名字替换类型 */
export const PetNameDecorateType = 2;
/**抢夺/强夺方名字替换类型 */
export const LootNameDecorateType = 3;
/**求救方名字替换类型 */
export const HelpNameDecorateType = 4;

/**查看记录身份类型枚举 */
export enum RecordWatchIdentity {
    /**第三方 */
    Other,
    /**主人 */
    Master,
    /**仆从 */
    Pet,
}