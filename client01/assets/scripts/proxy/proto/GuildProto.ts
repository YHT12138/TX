// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, GuildRequireInfo_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EGuildPositionType_Guild_Enum 
{
	EGuildPositionTypeNone = 0,		//未加入公会
	EGuildPositionTypeOridinary = 1,		//普通成员
	EGuildPositionTypePresbyter = 5,		//长老
	EGuildPositionTypeVicePresident = 9,		//副会长
	EGuildPositionTypePresident = 10,		//会长
}



export enum EGuildQuitType_Guild_Enum 
{
	EGuildQuitTypeNone = 0,		//未加入过公会
	EGuildQuitTypeTick = 1,		//被踢
	EGuildQuitTypeQuit = 2,		//主动退出
}



export enum EGuildUpdateType_Guild_Enum 
{
	Zero = 0,
	Base = 1,		//基本信息更新
	Member = 2,		//成员变化
	Apply = 3,		//申请列表
	Position = 4,		//职位变化
}



export enum EGuildOperationType_Guild_Enum 
{
	Zero = 0,
	AppointVice = 1,		//任命副会长
	RelieveVice = 2,		//解除副会长
	TickOut = 3,		//踢人
	Transfer = 4,		//转让公会
	Quit = 5,		//退出公会
	Join = 6,		//申请加入公会
	CancelJoin = 7,		//取消申请
	AgreeJoin = 8,		//同意申请
	AgreeAll = 9,		//全部同意
	RejectJoin = 10,		//拒绝申请
	RejectAll = 11,		//全部拒绝
	CancelAll = 12,		//取消全部申请
	AppointPresbyter = 13,		//任命长老
	RelievePresbyter = 14,		//解除长老
}



export enum TribeBattleAchieveType_Guild_Enum 
{
	SelfAchieve = 1,		//个人成就
	GuildAchieve = 2,		//公会成就
}



export enum GuildBattleBossResultType_Guild_Enum 
{
	Win = 1,
	Lose = 2,
}



export enum GuildGivePushType_Guild_Enum 
{
	Update = 1,		//更新
	Delete = 2,		//删除
}



export enum EGuildActionLogType_Guild_Enum 
{
	Zero = 0,
	Quit = 1,		//退出公会
	Join = 2,		//加入公会
	Devote = 3,		//签到
	TickOut = 4,		//踢人
}



export enum GuildWarStatus_Guild_Enum 
{
	Close = 0,		//蝶屋报名阶段
	ZoneMatch = 1,		//赛区匹配阶段
	GuildMatch = 2,		//公会匹配阶段
	Adjust = 3,		//报名布阵阶段
	LockTeam = 4,		//锁阵容时间
	Battle = 5,		//战斗阶段
	Account = 6,		//结算阶段
	Relax = 7,		//休战阶段
}



export enum GuildCondition_Guild_Enum 
{
	None = 0,		//无
	GuildWarRank = 1,		//公会战排名 [1,rank]
}



export enum GuildWarType_Guild_Enum 
{
	Normal = 0,		//普通
	Master = 1,		//星耀
	Peak = 2,		//巅峰
}



export enum GuildWarRiseType_Guild_Enum 
{
	Rise = 1,		//晋级
	None = 2,		//无
	Demotion = 3,		//降级
}



export class Apply_Guild_S2C implements IS2C {
	// 玩家基本信息
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional int64 applyDt = 2;
	applyDt?:number;
}

export class GuildDetail_Guild_S2C implements IS2C {
	// 公会基本信息
	guild?:GuildBaseInfo_GameDef_S2C;

	// 公会经验
	exp?:number;

	// 上次改名时间
	lModifyDt?:number;

	//日活跃度 // 本日内累计获得的公会经验
	dailyActNum?:number;

	//周活跃度 // 本周内累计获得的公会经验
	weekActNum?:number;

	// 蝶屋资金
	fund?:number;

	// 前七天总活跃 // 前7天累计签到次数
	lSeventAct?:number;

	// 有条件且可以使用的icons
	exIcons:List<GuildAvatarIconEx_Guild_S2C>;

	// 有条件且可以使用的avatars
	exAvatars:List<GuildAvatarIconEx_Guild_S2C>;

	// 本周累计签到(捐献)次数
	weekDevotes?:number;
}

export class PlayerGuild_Guild_S2C implements IS2C {
	// 公会id
	guildId?:number;

	// 最近一次退出公会时间
	lastQuitGuildDt?:number;

	// 职位 --EGuildPositionType
	position?:number;

	// 捐献次数记录
	hDevoteTimes?:number;

	//工会科技信息 【"type": level】
	skill?:string;

	// 已领取的活跃度宝箱
	dailyActNumTargeted:List<number>;

	// 周活跃
	weekActNum?:number;
}

export class GuildMember_Guild_S2C implements IS2C {
	// 玩家基本信息
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional uint32 position = 2;
	position?:number;

	// 周活跃
	weekActNum?:number;
}

export class GetPlayerGuild_Guild_C2S implements IC2S {
}

export class GetPlayerGuildR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//玩家在公会中的个人信息
	playerGuild?:PlayerGuild_Guild_S2C;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;
}

export class GetGuildList_Guild_C2S implements IC2S {
}

export class GetGuildListR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated gameDef.GuildBaseInfo guildList = 2;
	guildList:List<GuildBaseInfo_GameDef_S2C>;
}

export class SetNotice_Guild_C2S implements IC2S {
	//optional string notice = 1;
	notice?:string;
}

export class SetNoticeR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional GuildDetail guildDetail = 2;
	guildDetail?:GuildDetail_Guild_S2C;
}

export class GuildOperation_Guild_C2S implements IC2S {
	//操作类型
	operationType?:number;

	//目标id
	id?:number;
}

export class GuildOperationR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//玩家在公会中的个人信息
	playerGuild?:PlayerGuild_Guild_S2C;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;
}

export class GuildDevote_Guild_C2S implements IC2S {
}

export class GuildDevoteR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional PlayerGuild playerGuild = 2;
	playerGuild?:PlayerGuild_Guild_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

}

export class SearchGuild_Guild_C2S implements IC2S {
	//optional string key = 1;
	key?:string;
}

export class SearchGuildR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated gameDef.GuildBaseInfo guildList = 2;
	guildList:List<GuildBaseInfo_GameDef_S2C>;
}

export class CreateGuild_Guild_C2S implements IC2S {
	//optional string name                          = 1;
	name?:string;

	//optional string avatar                        = 2;
	avatar?:string;

	// 公会标志
	icon?:string;

	// 要求信息
	requireInfo?:GuildRequireInfo_GameDef_S2C;

	// 公会公告
	notice?:string;

	// 招募内容
	inviteContent?:string;
}

export class CreateGuildR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional PlayerGuild playerGuild = 2;
	playerGuild?:PlayerGuild_Guild_S2C;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;

	//optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetMemberList_Guild_C2S implements IC2S {
}

export class GetMemberListR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated GuildMember memberList = 2;
	memberList:List<GuildMember_Guild_S2C>;
}

export class GetApplyGuild_Guild_C2S implements IC2S {
}

export class GetApplyGuildR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated gameDef.GuildBaseInfo guildList = 2;
	guildList:List<GuildBaseInfo_GameDef_S2C>;
}

export class GetApplyList_Guild_C2S implements IC2S {
}

export class GetApplyListR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated Apply applyList = 2;
	applyList:List<Apply_Guild_S2C>;
}

export class ChangeAvatar_Guild_C2S implements IC2S {
	//optional string avatar = 1;
	avatar?:string;

	// 公会标志
	icon?:string;
}

export class ChangeAvatarR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;
}

export class GuildUpdateP_Guild_S2C implements IS2C {
	//optional uint32 updateType = 1;
	updateType?:number;
}

export class SendJoinGuildInvitation_Guild_C2S implements IC2S {
}

export class SendJoinGuildInvitationR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class GetGuildBaseInfo_Guild_C2S implements IC2S {
	//optional uint32 guildId = 1;
	guildId?:number;
}

export class GetGuildBaseInfoR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 公会基本信息
	info?:GuildBaseInfo_GameDef_S2C;
}

export class ChangeName_Guild_C2S implements IC2S {
	//optional string name = 1;
	name?:string;
}

export class ChangeNameR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;

	//optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetMultiGuildBaseInfos_Guild_C2S implements IC2S {
	//repeated uint32 guildIds = 1;
	guildIds:List<number>;
}

export class GetMultiGuildBaseInfosR_Guild_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.GuildBaseInfo baseInfos = 2;
	baseInfos:List<GuildBaseInfo_GameDef_S2C>;
}

export class ModifyRequire_Guild_C2S implements IC2S {
	//optional gameDef.GuildRequireInfo requireInfo = 1;
	requireInfo?:GuildRequireInfo_GameDef_S2C;

	// 招募内容
	inviteContent?:string;
}

export class ModifyRequireR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//公会详情
	guildDetail?:GuildDetail_Guild_S2C;
}

export class GetDailyActNumReward_Guild_C2S implements IC2S {
	//t_guild_daily_actNum_reward.code
	code?:number;
}

export class GetDailyActNumRewardR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//玩家在公会中的个人信息
	playerGuild?:PlayerGuild_Guild_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class SGuildActionLog_Guild_S2C implements IS2C {
	//optional uint32 playerId = 1;
	playerId?:number;

	// enum.EGuildActionLogType
	logType?:number;

	//optional uint64 dt = 3;
	dt?:number;

	//optional string args = 4;
	args?:string;
}

export class GetGuildActionLogL_Guild_C2S implements IC2S {
}

export class GetGuildActionLogLR_Guild_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated SGuildActionLog logL = 2;
	logL:List<SGuildActionLog_Guild_S2C>;
}

export class GuildActionLogP_Guild_S2C implements IS2C {
	//optional SGuildActionLog log = 1;
	log?:SGuildActionLog_Guild_S2C;
}

export class GetGuildMemberList_Guild_C2S implements IC2S {
	// 公会id
	guildId?:number;
}

export class GetGuildMemberListR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated GuildMember memberList = 2;
	memberList:List<GuildMember_Guild_S2C>;
}

export class GuildAvatarIconEx_Guild_S2C implements IS2C {
	// t_guild_icon.id
	id?:number;

	// 过期时间
	dt?:number;
}

export class GetGuildBaseAndMembers_Guild_C2S implements IC2S {
	// 公会id(允许查询跨服公会信息)
	guildId?:number;
}

export class GetGuildBaseAndMembersR_Guild_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.GuildBaseInfo info = 2;
	info?:GuildBaseInfo_GameDef_S2C;

	//repeated GuildMember memberList = 3;
	memberList:List<GuildMember_Guild_S2C>;
}