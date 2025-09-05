let offset = 0;
/**地图移动能力 */
export const GuildFortressMapMove = 1 << offset++;
/**地图鼠标滚轮缩放能力 */
export const GuildFortressMapMouseWheelScale = 1 << offset++;
/**地图双指触摸缩放能力 */
export const GuildFortressMapTwoFingerScale = 1 << offset++;
/**响应地图格子点击能力 */
export const GuildFortressMapTileClick = 1 << offset++;
/**感知鼠标位置所在地图格子能力 */
export const GuildFortressMapTileMoushLocaltion = 1 << offset++;


/**堡垒战状态 */
export enum GuildFortressState {
    /**未开启 */
    Close,
    /**报名阶段 */
    Register,
    /**等待匹配结果 */
    WaitMatch,
    /**匹配结果查看阶段 */
	MatchWatch,
    /**查看战场阶段 */
    FightWatch,
    /**战斗保护期阶段 */
	FightProtect,
    /**战斗混战阶段 */
	FightNormal,
    /**战斗结束阶段，可查看排行榜 */
    FightEnd,
}

export type GuildFortressGameState = {
    /**当前状态 */
    state: GuildFortressState,
    /**当前状态服务端结束时间，这里的时间是服务器时间 */
    serverStartDt: number,
    /**当前状态服务端结束时间，这里的时间是服务器时间 */
    serverEndDt: number,
}

export enum GuildFortressFightType {
    /**空 */
    None,
    /**周赛 */
    Week,
    /**月赛 */
    Month,
}