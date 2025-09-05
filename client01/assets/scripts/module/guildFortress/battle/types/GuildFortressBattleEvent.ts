export enum GuildFortressBattleEvent {
    /**自动攻击建筑状态更新 */
    AutoFightBuildUpdate,
    /**自动攻击对手状态更新 */
    AutoFightPlayerUpdate,
    /**玩家信息更新，派发所有改变的ID */
    PlayerInfoUpdate,
    /**建筑信息更新，派发所有改变的ID */
    BuildInfoUpdate,
    /**蝶屋信息更新，派发所有改变的ID */
    GuildInfoUpdate,
    /**移动信息更新，派发所有改变的ID */
    MoveInfoUpdate,
    /**战斗信息更新，派发所有改变的ID */
    FightInfoUpdate,
    /**死亡信息更新，派发所有改变的ID */
    DeadInfoUpdate,
    /**当前阵容信息变化 */
    FormationUpdate,
    /**加速cd结束 */
    SpeedUpCdEnd,
    /**建筑归属更新，派发所有改变的ID */
    BuildGuildUpdate,
    /**建筑状态更新，派发所有改变的ID */
    BuildStateUpdate,
    /**玩家状态更新，派发所有改变的ID */
    PlayerStateUpdate,
    /**玩家自己的信息更新 */
    MyPlayerInfoUpdate,
    /**玩家自己的状态更新 */
    MyPlayerStateUpdate,

    /**挑战展示信息更新 */
    ChallengeShowInfoUpdate,
    /**连杀展示信息更新 */
    ContinueKillShowInfoUpdate,
    /**终结连杀展示信息更新 */
    ShutDownShowInfoUpdate,
    /**击败展示信息更新 */
    DefeatShowInfoUpdate,
    /**战场广播信息更新 */
    BroadcastShowInfoUpdate,

    /**定位地图到某一瓦片位置，参数为瓦片ID，过渡动画时间 */
    LocationTile,
    /**点击地图某一建筑，参数为瓦片ID */
    ClickBuild,
    /**点击地图空白区域 */
    ClickMapEmpty,


    /**战场广播信息播放完毕 */
    BroadcastPopComplete,
}