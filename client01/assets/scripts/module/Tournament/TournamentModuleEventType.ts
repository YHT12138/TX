export enum TournamentModuleEventType {

    UpdateBtns,
    /**战斗开始 */
    BattleStart,
    /**战斗结束 */
    BattleEnd,
    InfoUpdate,
    /**战斗信息更新 */
    ChallengeInfoUpdate,
    TurretInfoUpdate,
    TipClickTimeout,
    HangupTorchItemChanged,
    /**退出游戏 */
    ExitGame,

    /** 更新报名按钮 */
    UpdateSignUpBtn,
    /** 弹出窗口 */
    OpenPopView,
    /** 更新鼓舞升级界面 */
    updateInspireView,
    /** 更新主界面鼓舞等级 */
    updateInspireLevel,
    /** 更新挂机界面标签 */
    StageInfoUpdate,
    /** 更新buff */
    updateBuffList,
    /**飘字buff */
    showBuffTip,
    /** 狗粮动画 */
    CollectCoin,

    //更新广告按钮
    updateAdvBtn,

   
   
}

export enum TournamentStageType{

    /** 报名阶段 */
    signUpStage,
    /** 准备阶段 */
    readyStage,
    /** 比赛阶段 */
    matchStage,
    /** 比赛结束 */
    endStage,
    /** 匹配阶段 */
    waitStage
}

export enum TournamentStageTimeType{
    /**报名开始时间 */
    signUp_BeginTime,
    /**报名结束时间 */
    signUp_EndTime,
    /**比赛开始时间 */
    matchBeginTime,
    /**比赛结束时间 */
    matchEndTime,
    /**下一次报名时间 */
    nextSignUpTime,
}
