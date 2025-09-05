export enum FriendPetModuleEventType {
    /**主人信息更新 */
    MasterUpdate,
    /**宠物列表更新 */
    PetListUpdate,
    /**次数信息更新 */
    TimesInfoUpdate,
    /**可抓捕列表更新 */
    SelectPetListUpdate,
    /**可抓捕列表最后一次拉取时间更新 */
    SelectPetListPullTimeUpdate,
    /**已结束工作列表更新 */
    EndWorkListUpdate,
    /**仆从互动记录更新 */
    PetRecordListUpdate,
    /**广播记录列表更新 */
    BroadcastListUpdate,
    /**点赞信息更新 */
    LikeCountInfoUpdate,
    /**仆从特效更新 */
    PetEffectUpdate,

    /**仆从复仇列表接口返回 */
    GetRevengeListRResponse,

    /**仆从邮件列表更新 */
    PetMailListUpdate,
    /**仆从读邮件接口返回 */
    ReadPetMailRResponse,
    /**仆从删除邮件接口返回 */
    DelPetMailRResponse,
}