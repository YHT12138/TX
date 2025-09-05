export enum TeamExpeditionModuleEventType {
    //创建队伍
    CreateTeam,

    /**全量更新队伍数据，直接刷新界面 */
    UdpateTeamInfo,

    //组队大厅列表拉取
    GetTeamHallList,

    //更新队伍申请加入列表
    RefreshApplyList,

    //无队伍收到邀请列表更新
    UnTeamInviteList,

    //无队伍申请过的列表更新
    UdpateUnTeamApplyList,


    UpdateFriendList,

    UpdateGuildList,

    //更新界面红点
    UpdateTeamHelpRed,

    //战斗
    BATTLE_START,
    BATTLE_END,

}
