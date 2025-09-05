
export enum HeroTransformEventType {
    UpdateTransformHeroInfo,    // 英雄信息变更
    UpdateTransformInfo,        // 改造信息变更
    TransformHeroInfoPush,      // 英雄信息变更推送

    RequestHeroTransformInfo,   // 请求英雄信息
    ChooseTransformHero,        // 选择改造英雄
    FinishTransformHero,        // 进度满后改造英雄
    ChooseSkill,                // 选择改造天赋
    ResetSkill,                 // 重置天赋
    GetCurTransformHeroInfo,    // 获取当前改造的英雄

    ProgressFinish,             // 进度完成
    FinishTask,                 // 完成任务

    /**选技能动画播放完成 */
    ChooseSkillAnimDone,
    /**广告奖励接口回调 */
    AdvCallBack,
    /**减cd接口返回 */
    ReduceTransformingTimeByItemRResponse,
}