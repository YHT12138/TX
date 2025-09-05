/**堡垒战战场状态 */
export enum GuildFortressBattleState {
    /**未初始化 */
    NotInit,
    /**加载地图数据中 */
    LoadMap,
    /**等待开始 */
    WaitOpen,
    /**保护期，不可以攻打大本营 */
    Protect,
    /**正常战斗 */
    Normal,
    /**战斗结束 */
    Close,
}

/**堡垒战蝶屋状态 */
export enum GuildFortressBattleGuildState {
    /**死亡，大本营被占领 */
    Dead,
    /**正常状态 */
    Normal,
}

/**堡垒战玩家状态 */
export enum GuildFortressBattlePlayerState {
    /**初始状态，未布阵，无法操作 */
    Init,
    /**死亡 */
    Dead,
    /**待机 */
    StandBy,
    /**移动 */
    Move,
    /**战斗 */
    Fight,

    /**已淘汰，公会大本营被占领时更新 */
    Fail,
}

/**堡垒战建筑展示状态 */
export enum GuildFortressBattleBuildShowState {
    /**正常状态 */
    Normal,
    /**战斗 */
    Fight,
    /**保护期，无法攻打 */
    Protect,
}

/**堡垒战操作类型 */
export enum GuildFortressBattleOperateType {
    /**加速行军 */
    SpeedUp,
    /**攻打建筑 */
    AttackBuild,
    /**攻打玩家，参数为玩家ID */
    AttackPlayer,
    /**自杀 */
    Suicide,
    /**移动，参数为建筑ID */
    Move,
    /**设置阵容 */
    Formation,
    /**立即复活 */
    RebornRightNow,
}

/**尝试攻打建筑接口结果类型 */
export enum AttackBuildResultType {
    /**可以攻打 */
    CanAttack,
    /**不在待机状态 */
    NotStandBy,
    /**不能攻打自己蝶屋的建筑 */
    CanAttackSelfBuild,
    /**建筑内有其他蝶屋玩家 */
    HaveOtherGuildPlayer,
    /**建筑血量为0 */
    BuildHpZero,

    /**异常状态 */
    Abnormal,
}