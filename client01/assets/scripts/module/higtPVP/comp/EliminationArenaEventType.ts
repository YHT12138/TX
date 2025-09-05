import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { GetBattleListR_EliminationArena_S2C, GetRanksR_EliminationArena_S2C, RoundBattleInfo2_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export enum EliminationArenaEventType {
    /**获取战斗列表信息 */
    GetBattleList,
    /**获取赛程信息 */
    GetScheduleinfo,
    /**获取竞猜数据 */
    GetGuessInfo,
    // /**竞猜信息更新 */
    // betInfoUpdate,
    /**排行榜数据返回 */
    getRankInfo,
    /**获取历史前3信息 */
    getTop3Info,

    /**数据刷新 */
    DataUpdate,

    /**红包数据刷新 */
    redBagInfoUpdate,

    /**点赞返回 */
    topAddUpdate,
    /**获取前四周排行榜 */
    getSeaverRankInfo,
    /**跳转到赛程总览界面 */
    jumpToSchduleView,

    /**隐藏队伍 */
    hideTeam,

    openFormationView

}

/**小组赛战斗信息 */
export interface HighPVPBattleData {
    //上一次时间戳
    dt: number,
    battleInfo: GetBattleListR_EliminationArena_S2C
}

/**排行榜信息 */
export interface HighPVPRankData {
    /**上一次拉取时间抽戳 */
    dt: number,
    /**，1-8是小组赛，9是淘汰赛 */
    group: number

    rankInfo: GetRanksR_EliminationArena_S2C
}

/**赛程信息 */
export interface HighPVPScheduleData {
    /**上一次拉取时间抽戳 */
    dt: number,
    /**赛程信息 */
    scheduleInfo: List<RoundBattleInfo2_EliminationArena_S2C>
    /**赛程里面全部玩家的信息 */
    schedulePlayerDic: Dictionary<number, BaseInfo_GameDef_S2C>

}


export enum HighPVPTimeFlow {

    /**小组赛分组阶段 */
    GroupStageGrouping,


    /**小组赛战斗阶段 */
    GroupStageBattle,

    /**淘汰赛布阵阶段 */
    EliminationGrouping,

    /**淘汰赛锁阵和竞猜阶段 */
    EliminationLockAndGuess,

    /**淘汰赛战斗阶段 */
    EliminationBattle,

}


export enum scheduleStage {
    unOpen,
    openIng,
    pass
}


// export enum HighConfigTime {
//     /**小组赛分组  周一6点前 */
//     group_Grouping = 1,
//     /**小组赛战斗阶段  周一6点到21点 */
//     group_Battling = 2,


//     /**64进32布阵阶段  周一21到周二18 */
//     elimination_64Forma,
//     /**64进32锁阵容和竞猜阶段  周二18到周二20 */
//     elimination_64GuessAndLock,
//     /**64进32战斗阶段  周二20到周二21 */
//     elimination_64Battling,


//     /**32进16布阵阶段  周二21到周三18 */
//     elimination_32Forma,
//     /**32进16锁阵容和竞猜阶段  周三18到周三20 */
//     elimination_32GuessAndLock,
//     /**32进16战斗阶段  周三20到周三21 */
//     elimination_32Battling,


//     /**16进8布阵阶段  周三21到周四18 */
//     elimination_16Forma,
//     /**16进8锁阵容和竞猜阶段  周四18到周四20 */
//     elimination_16GuessAndLock,
//     /**16进8战斗阶段  周四20到周四21 */
//     elimination_16Battling,



//     /**8进4布阵阶段  周四21到周五18 */
//     elimination_8Forma,
//     /**8进4锁阵容和竞猜阶段  周五18到周五20 */
//     elimination_8GuessAndLock,
//     /**8进4战斗阶段  周五20到周五21 */
//     elimination_8Battling,


//     /**4进2布阵阶段  周五21到周六18 */
//     elimination_4Forma,
//     /**4进2锁阵容和竞猜阶段  周六18到周六20 */
//     elimination_4GuessAndLock,
//     /**4进2战斗阶段  周六20到周六21 */
//     elimination_4Battling,


//     /**2进1布阵阶段  周六21到周日18 */
//     elimination_2Forma,
//     /**2进1锁阵容和竞猜阶段  周日18到周日20 */
//     elimination_2GuessAndLock,
//     /**2进1战斗阶段  周日20到周日21 */
//     elimination_2Battling,

// }

