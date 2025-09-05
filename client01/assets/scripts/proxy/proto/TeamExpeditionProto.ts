// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Team_GameDef_S2C, TeamMember_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";


export enum TeamExpeditionBattleStatus_TeamExpedition_Enum 
{
	Zero = 0,		//准备状态
	Battle = 1,		//战斗状态
}



export enum TeamExpeditionBattleEntityType_TeamExpedition_Enum 
{
	Zero = 0,		//填充0
	Player = 1,		//玩家
	Creep = 2,		//怪物
}



export enum TeamExpeditionSkillType_TeamExpedition_Enum 
{
	Zero = 0,		//填充0
	One = 1,		//一字型，危险域 scope[宽度,长度]
	Cross = 2,		//十字型，危险域 scope[宽度,长度]
	Sector = 3,		//扇形，危险域 scope[起点宽度,长度]
	SymmetrySector = 4,		//对称扇形，危险域 scope[起点宽度,长度]
	Circle = 5,		//圆形，危险域 scope[边长]
	ConcentricCircle = 6,		//同心圆，安全域 scope[边长]
	QuaternaryLaw = 7,		//四系阵法，安全域 scope[距离长度,矩形边长]
	RandomTrack = 8,		//随机跑圈阵法，安全域 scope[半长,半宽,矩形边长]
	QuaternaryCornerLaw = 9,		//四系角落阵法，安全域 scope[半长,半宽,矩形边长]
	RecoverBlood = 10,		//恢复血量，x秒内造成伤害少于y%时恢复z%血量 scope[y,z]
	FullScreen = 11,		//全屏伤害，x秒内造成伤害少于y%时造成z伤害 scope[y,z]
	Rage = 12,		//狂暴，x秒内造成伤害少于y%时，每秒恢复z生命，每秒造成1伤害，持续b秒 scope[y,z,a,b]
}



export enum TeamExpeditionQuaternaryLawType_TeamExpedition_Enum 
{
	Zero = 0,		//填充0
	Fire = 1,		//火
	Earth = 2,		//土
	Wind = 3,		//风
	Water = 4,		//水
}



export enum TeamExpeditionSkillStatusType_TeamExpedition_Enum 
{
	Zero = 0,		//填充0
	Guide = 1,		//引导
	BreakOff = 2,		//中断
	TakeEffect = 3,		//生效
}



export enum TeamType_TeamExpedition_Enum 
{
	Zero = 0,		//填充0
	TeamBoss = 1,		//组队boss
	TeamRecharge = 2,		//组队充值
	TeamHangUp = 3,		//组队挂机
	TeamNormalBoss = 4,		//常驻组队boss
}



export class TeamInfo_TeamExpedition_S2C implements IS2C {
	//optional gameDef.Team team    = 1;
	team?:Team_GameDef_S2C;

	//optional uint32 sectionId     = 2;
	sectionId?:number;

	//队伍类型
	teamType?:number;

	// 最近一次招募的时间戳
	lastRecruitDt?:number;
}

export class TeamExpeditionChallengeInfo_TeamExpedition_S2C implements IS2C {
	// 关卡id
	sectionId?:number;

	// 已挑战次数
	num?:number;
}

export class TeamExpeditionInfo_TeamExpedition_S2C implements IS2C {
	//队伍类型
	teamType?:number;

	// 队伍信息
	teamInfo?:TeamInfo_TeamExpedition_S2C;

	// 已通过关卡
	sectionId?:number;

	// 挂机时间戳
	hangUpStartDt?:number;

	//repeated TeamExpeditionChallengeInfo challengeList = 5;
	challengeList:List<TeamExpeditionChallengeInfo_TeamExpedition_S2C>;

	// 已领取成就奖励
	targeted:List<number>;

	// 战斗信息
	battleInfo?:TeamExpeditionBattleInfo_TeamExpedition_S2C;
}

export class ApplyRecords_TeamExpedition_S2C implements IS2C {
	//队伍类型
	teamType?:number;

	// 【teamId = dt】
	list:Dictionary<number,number>;
}

export class GetTeamExpeditionInfo_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class GetTeamExpeditionInfoR_TeamExpedition_S2C implements IS2C {
	//optional int64 err               = 1;
	err?:number;

	//repeated TeamExpeditionInfo infos = 2;
	infos:List<TeamExpeditionInfo_TeamExpedition_S2C>;

	//申请记录
	applyRecords:List<ApplyRecords_TeamExpedition_S2C>;

	//被邀请记录
	beInviteTeams:List<TeamInfo_TeamExpedition_S2C>;
}

export class GetTeamList_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class GetTeamListR_TeamExpedition_S2C implements IS2C {
	//optional int64 err      = 1;
	err?:number;

	// 队伍信息
	teams:List<TeamInfo_TeamExpedition_S2C>;
}

export class CreateTeam_TeamExpedition_C2S implements IC2S {
	//optional string name      = 1; 
	name?:string;

	// boss关卡，暂时不需要
	sectionId?:number;

	//队伍类型
	teamType?:number;

	// 需求挂机关卡数
	hangUpSectionId?:number;

	// 进队密码
	password?:string;

	// 自动同意
	isAutoAgree?:boolean;

	// 是否公开
	isPublic?:boolean;
}

export class CreateTeamR_TeamExpedition_S2C implements IS2C {
	//optional int64 err     = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class DissolveTeam_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class DissolveTeamR_TeamExpedition_S2C implements IS2C {
	//optional int64 err      = 1;
	err?:number;

	// 队伍列表
	teams:List<TeamInfo_TeamExpedition_S2C>;
}

export class ApplyTeam_TeamExpedition_C2S implements IC2S {
	// 队伍id
	id?:number;

	//队伍类型
	teamType?:number;

	// 邀请申请不需要队长确认
	isInvite?:boolean;

	// 密码
	password?:string;
}

export class ApplyTeamR_TeamExpedition_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//申请时间
	applyTime?:number;
}

export class ApplyRecord_TeamExpedition_S2C implements IS2C {
	//optional gameDef.TeamMember member = 1;
	member?:TeamMember_GameDef_S2C;

	// 申请时间
	dt?:number;

	//队伍类型
	teamType?:number;
}

export class GetApplyRecord_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class GetApplyRecordR_TeamExpedition_S2C implements IS2C {
	//optional int64 err           = 1;
	err?:number;

	//repeated ApplyRecord records = 2;
	records:List<ApplyRecord_TeamExpedition_S2C>;
}

export class AgreeMember_TeamExpedition_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	//队伍类型
	teamType?:number;
}

export class AgreeMemberR_TeamExpedition_S2C implements IS2C {
	//optional int64 err           = 1;
	err?:number;

	//optional TeamInfo team       = 2;
	team?:TeamInfo_TeamExpedition_S2C;

	//repeated ApplyRecord records = 3;
	records:List<ApplyRecord_TeamExpedition_S2C>;
}

export class RefuseMember_TeamExpedition_C2S implements IC2S {
	// 当playerId为0时全部拒绝
	playerId?:number;

	//队伍类型
	teamType?:number;
}

export class RefuseMemberR_TeamExpedition_S2C implements IS2C {
	//optional int64 err           = 1;
	err?:number;

	//optional TeamInfo team       = 2;
	team?:TeamInfo_TeamExpedition_S2C;

	//repeated ApplyRecord records = 3;
	records:List<ApplyRecord_TeamExpedition_S2C>;
}

export class QuitTeam_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class QuitTeamR_TeamExpedition_S2C implements IS2C {
	//optional int64 err      = 1;
	err?:number;

	// 队伍列表
	teams:List<TeamInfo_TeamExpedition_S2C>;
}

export class TickMember_TeamExpedition_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	//队伍类型
	teamType?:number;
}

export class TickMemberR_TeamExpedition_S2C implements IS2C {
	//optional int64 err     = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class RefuseInvite_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;

	//队伍id
	teamId?:number;
}

export class RefuseInviteR_TeamExpedition_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class ChangeFormation_TeamExpedition_C2S implements IC2S {
	// 玩家id 列表
	playerIds:List<number>;

	//队伍类型
	teamType?:number;
}

export class ChangeFormationR_TeamExpedition_S2C implements IS2C {
	//optional int64 err     = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class TransferLeader_TeamExpedition_C2S implements IC2S {
	// 玩家id
	playerId?:number;

	//队伍类型
	teamType?:number;
}

export class TransferLeaderR_TeamExpedition_S2C implements IS2C {
	//optional int64 err     = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class SearchTeam_TeamExpedition_C2S implements IC2S {
	// 队伍id
	id?:number;

	//队伍类型
	teamType?:number;

	// 队伍名称
	name?:string;
}

export class SearchTeamR_TeamExpedition_S2C implements IS2C {
	//optional int64 err      = 1;
	err?:number;

	//repeated TeamInfo teams = 2;
	teams:List<TeamInfo_TeamExpedition_S2C>;
}

export class ApplyRecordP_TeamExpedition_S2C implements IS2C {
	//optional ApplyRecord record = 1;
	record?:ApplyRecord_TeamExpedition_S2C;
}

export class TeamExpeditionInfoP_TeamExpedition_S2C implements IS2C {
	//optional TeamExpeditionInfo info = 1;
	info?:TeamExpeditionInfo_TeamExpedition_S2C;

	// 对playerIds里面的玩家信息重新拉取publicInfo以查看英雄属性
	playerIds:List<number>;
}

export class Challenge_TeamExpedition_C2S implements IC2S {
	//optional uint32 sectionId = 1;
	sectionId?:number;
}

export class ChallengeR_TeamExpedition_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated gameDef.BaseInfo players = 2;
	players:List<BaseInfo_GameDef_S2C>;
}

export class TeamExpeditionAssistInfoP_TeamExpedition_S2C implements IS2C {
	//optional TeamExpeditionInfo info            = 1;
	info?:TeamExpeditionInfo_TeamExpedition_S2C;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetTeamExpeditionRewards_TeamExpedition_C2S implements IC2S {
	//optional uint32 sectionId = 1;
	sectionId?:number;
}

export class GetTeamExpeditionRewardsR_TeamExpedition_S2C implements IS2C {
	//optional int64 err                          = 1;
	err?:number;

	//optional TeamExpeditionInfo info            = 2;
	info?:TeamExpeditionInfo_TeamExpedition_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class ClearApplyRecordP_TeamExpedition_S2C implements IS2C {
	//队伍类型
	teamType?:number;

	//optional int64 playerId = 2;
	playerId?:number;
}

export class TeamExpeditionTeamListP_TeamExpedition_S2C implements IS2C {
	// 队伍信息
	teams:List<TeamInfo_TeamExpedition_S2C>;
}

export class GetPlayerTeamExpeditionInfo_TeamExpedition_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	//队伍类型
	teamType?:number;
}

export class GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C implements IS2C {
	//optional int32 err               = 1;
	err?:number;

	//optional TeamExpeditionInfo info = 2;
	info?:TeamExpeditionInfo_TeamExpedition_S2C;
}

export class GetInviteFriendIds_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class GetInviteFriendIdsR_TeamExpedition_S2C implements IS2C {
	//optional int32 err       = 1;
	err?:number;

	//repeated int64 canInviteList = 2;
	canInviteList:List<number>;
}

export class GetInviteGuildPlayerIds_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class GetInviteGuildPlayerIdsR_TeamExpedition_S2C implements IS2C {
	//optional int32 err       = 1;
	err?:number;

	//repeated int64 canInviteList = 2;
	canInviteList:List<number>;
}

export class ModifyTeam_TeamExpedition_C2S implements IC2S {
	//optional string name      = 1;
	name?:string;

	//optional uint64 hangUpSectionId  = 2;
	hangUpSectionId?:number;

	//optional string password  = 3;
	password?:string;

	//optional bool isAutoAgree = 4;
	isAutoAgree?:boolean;
}

export class ModifyTeamR_TeamExpedition_S2C implements IS2C {
	//optional uint32 err    = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class InviteFriend_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;

	//optional int64 invitePlayerId = 2;
	invitePlayerId?:number;
}

export class InviteFriendR_TeamExpedition_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class BeInviteFriendP_TeamExpedition_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TeamInfo team = 2;
	team?:TeamInfo_TeamExpedition_S2C;
}

export class ApplyLeader_TeamExpedition_C2S implements IC2S {
	//队伍类型
	teamType?:number;
}

export class ApplyLeaderR_TeamExpedition_S2C implements IS2C {
	//optional uint32 err        = 1;
	err?:number;

	//optional TeamInfo teamInfo = 2;
	teamInfo?:TeamInfo_TeamExpedition_S2C;
}

export class TeamExpeditionPartTeamListP_TeamExpedition_S2C implements IS2C {
	//repeated TeamInfo teams   = 1;
	teams:List<TeamInfo_TeamExpedition_S2C>;

	// 表示队伍删除了
	removeList:List<number>;
}

export class TeamExpeditionBattleEntityInfo_TeamExpedition_S2C implements IS2C {
	// 玩家id，怪物的玩家id为1
	playerId?:number;

	// 实体类型 enum.TeamExpeditionBattleEntityType
	entityType?:number;

	// 生命值
	life?:number;

	// 最近一次攻击时间戳
	lastAttackDt?:number;

	// 四系阵法系别类型 enum.TeamExpeditionQuaternaryLawType
	typ?:number;

	// 最大生命值
	maxLife?:number;
}

export class TeamExpeditionBattleInfo_TeamExpedition_S2C implements IS2C {
	//repeated TeamExpeditionBattleEntityInfo entityList = 1;
	entityList:List<TeamExpeditionBattleEntityInfo_TeamExpedition_S2C>;

	// 战斗状态 enum.TeamExpeditionBattleStatus
	status?:number;

	// 战斗开始时间戳(包括准备阶段)
	beginDt?:number;

	// 战报，用于处理技能引导恢复
	battleInfo?:BattleInfo_TeamExpedition_S2C;

	// 当前关卡id
	sectionId?:number;
}

export class BattleInfoP_TeamExpedition_S2C implements IS2C {
	// 战报，只有每回合的数据
	battleInfo?:BattleInfo_TeamExpedition_S2C;
}

export class AttackCreep_TeamExpedition_C2S implements IC2S {
}

export class AttackCreepR_TeamExpedition_S2C implements IS2C {
	//@receiveErr = True

	//optional uint32 err                          = 1;
	err?:number;

	//optional TeamExpeditionBattleInfo battleInfo = 2;
	battleInfo?:TeamExpeditionBattleInfo_TeamExpedition_S2C;
}

export class TeamExpeditionBattleInfoP_TeamExpedition_S2C implements IS2C {
	//optional TeamExpeditionBattleInfo battleInfo = 1;
	battleInfo?:TeamExpeditionBattleInfo_TeamExpedition_S2C;
}

export class TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C implements IS2C {
	// 英雄code
	code?:number;

	// 属性列表[输出、治疗、承受伤害]
	attrList:List<number>;
}

export class TeamExpeditionBattleRecordInfo_TeamExpedition_S2C implements IS2C {
	//optional uint64 playerId                             = 1;
	playerId?:number;

	//repeated TeamExpeditionBattleRecordHeroInfo heroList = 2;
	heroList:List<TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C>;
}

export class TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C implements IS2C {
	//repeated TeamExpeditionBattleRecordInfo recordList = 1;
	recordList:List<TeamExpeditionBattleRecordInfo_TeamExpedition_S2C>;

	//optional bool win                                  = 2;
	win?:boolean;
}

export class ScopeInfo_TeamExpedition_S2C implements IS2C {
	// 【x,y】
	pos:List<number>;

	// 四系阵法系别类型 enum.TeamExpeditionQuaternaryLawType
	typ?:number;
}

export class BattleRes_TeamExpedition_S2C implements IS2C {
	// 目标id
	entityId?:number;

	// 来源id
	sourceId?:number;

	// 技能伤害
	value?:number;

	// 作用后血量
	life?:number;

	// 技能来源
	skillId?:number;

	// 技能范围
	scopeList:List<ScopeInfo_TeamExpedition_S2C>;

	// 技能状态
	status?:number;
}

export class BattleRound_TeamExpedition_S2C implements IS2C {
	// 回合数
	roundNum?:number;

	// 序列
	index?:number;

	// 回合数
	resNum?:number;

	// 目标作用效果
	roundRes:List<BattleRes_TeamExpedition_S2C>;
}

export class BattleInfo_TeamExpedition_S2C implements IS2C {
	// 战斗时间
	battleDt?:number;

	// 战斗回合
	rounds:List<BattleRound_TeamExpedition_S2C>;

	// 关卡id
	sectionId?:number;
}

export class DispatchCmd_TeamExpedition_C2S implements IC2S {
	//optional string cmdArgs = 1;
	cmdArgs?:string;
}

export class DispatchCmdR_TeamExpedition_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional string cmdArgs = 2;
	cmdArgs?:string;
}

export class DispatchCmdP_TeamExpedition_S2C implements IS2C {
	//optional string cmdArgs = 1;
	cmdArgs?:string;
}

export class Recruit_TeamExpedition_C2S implements IC2S {
}

export class RecruitR_TeamExpedition_S2C implements IS2C {
	//optional uint32 err        = 1;
	err?:number;

	//optional TeamInfo teamInfo = 2;
	teamInfo?:TeamInfo_TeamExpedition_S2C;
}

export class PlayerApplyListInfoP_TeamExpedition_S2C implements IS2C {
	//申请记录
	applyRecord?:ApplyRecords_TeamExpedition_S2C;
}

export class PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C implements IS2C {
	//队伍类型
	teamType?:number;

	//被移除的队伍id
	beInviteTeamId?:number;
}