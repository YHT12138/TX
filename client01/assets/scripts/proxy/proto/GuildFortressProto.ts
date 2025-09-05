// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { GuildBaseInfo_GameDef_S2C, SClientCost_GameDef_S2C, Hero_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C, VehicleInfo_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum EMapGridType_GuildFortress_Enum 
{
	Empty = 0,		//空
	Obstacle = 1,		//障碍物
	BigBase = 2,		//大据点
	MidBase = 3,		//中据点
	SmlBase = 4,		//小据点
	Crystal = 5,		//魂火
	Core = 6,		//核心
	Fortress = 7,		//城堡
}



export enum EPlayerState_GuildFortress_Enum 
{
	Dead = 0,
	Normal = 1,
	Move = 2,
	Fight = 3,
}



export enum EActivityState_GuildFortress_Enum 
{
	Close = 0,		//活动关闭
	Match = 1,		//匹配阶段
	Pending = 2,		//准备阶段
	Fight = 3,		//战斗阶段
}



export class CheckInInfo_GuildFortress_C2S implements IC2S {
	//    optional bool isMonth = 1;
	isMonth?:boolean;
}

export class CheckInInfoR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 已经报名的公会信息
	info:List<GuildBaseInfo_GameDef_S2C>;

	// 所在公会是否已经报名
	isCheckIn?:boolean;

	// 战场id,不一定有值
	warfieldId?:number;

	// 战场开没开
	isOpen?:boolean;

	// 是否勾选了自动报名 true 已勾选 false 未勾选
	isAutoCheckIn?:boolean;
}

export class GuildMemberInfo_GuildFortress_S2C implements IS2C {
	// 玩家id
	playerId?:number;

	// 名字
	name?:string;

	// 战力
	fightCap?:number;

	// 头像
	avatar?:string;

}

export class GetGuildMembers_GuildFortress_C2S implements IC2S {
	//    optional uint32 guildId = 1;
	guildId?:number;

	//    optional bool isMonth = 2;
	isMonth?:boolean;
}

export class GetGuildMembersR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated GuildMemberInfo infos = 2;
	infos:List<GuildMemberInfo_GuildFortress_S2C>;
}

export class CheckIn_GuildFortress_C2S implements IC2S {
}

export class CheckInR_GuildFortress_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	// 所在公会是否已经报名
	isCheckIn?:boolean;
}

export class StateInfo_GuildFortress_S2C implements IS2C {
	// 1 匹配 2 准备 3 战斗
	state?:number;

	//    optional uint32 startDt = 2;
	startDt?:number;

	//    optional uint32 endDt = 3;
	endDt?:number;
}

export class RoundInfo_GuildFortress_S2C implements IS2C {
	// 历史周数 后端用
	gameId?:number;

	// 该轮开启的当天0点
	startZeroTime?:number;

	//    optional bool isMonth = 3;
	isMonth?:boolean;
}

export class GetRoundTime_GuildFortress_C2S implements IC2S {
}

export class GetRoundTimeR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 本周的时间信息
	stateInfos:List<StateInfo_GuildFortress_S2C>;

	// 本轮的时间信息
	roundInfos:List<RoundInfo_GuildFortress_S2C>;

	// 当前的周
	gameId?:number;
}

export class WarfieldGuildInfo_GuildFortress_S2C implements IS2C {
	// 公会id
	guildId?:number;

	// 初始魂火格子id
	crystalGridId?:number;

	// 击败你蝶屋的公会id 没有就是0
	killerGuild?:number;
}

export class GetWarFieldsInfo_GuildFortress_C2S implements IC2S {
}

export class GetWarFieldsInfoR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated GridInfo info = 2;
	info:List<GridInfo_GuildFortress_S2C>;

	//    optional uint32 protectEndDt = 3;
	protectEndDt?:number;

	//    repeated AOIMemberInfo allMemberInfo = 4;
	allMemberInfo:List<AOIMemberInfo_GuildFortress_S2C>;

	// 玩家自己的信息
	playerInfo?:AOIMemberInfo_GuildFortress_S2C;

	// 战场内所有公会信息
	guildInfos:List<WarfieldGuildInfo_GuildFortress_S2C>;
}

export class AOIMemberInfo_GuildFortress_S2C implements IS2C {
	//    optional uint32 playerId = 1;
	playerId?:number;

	// enum.EPlayerState 玩家状态
	state?:number;

	// 状态结束时间
	stateEndDt?:number;

	//    optional string name = 4;
	name?:string;

	// 公会id 用于判断敌我
	guildId?:number;

	// 头像
	avatar?:string;

	// 当前格子id
	gridId?:number;

	// 原格子id 用于展示路径
	originalGridId?:number;

	// 服务器id
	serverId?:number;

	// 发生战斗时才有值 打建筑是0
	fightTargetId?:number;

	// 体力
	power?:number;

	// 战力
	fightCap?:number;

	// 公会名字
	guildName?:string;

	// 状态开始时间
	stateStartDt?:number;

	// 移动格子数
	moveGridNum?:number;

	//    optional uint32 lifes = 16;
	lifes?:number;

	//    optional uint32 speedUpEndDt = 17;
	speedUpEndDt?:number;

	// 连杀数
	continueKillCount?:number;

	// 是否战斗发起者
	isAttacker?:boolean;
}

export class GridInfo_GuildFortress_S2C implements IS2C {
	//    optional uint32 id = 1;
	id?:number;

	// 所属公会
	ownerGuildId?:number;

	// 在格子上的玩家
	member:List<AOIMemberInfo_GuildFortress_S2C>;

	//    optional uint32 hp = 4;
	hp?:number;
}

export class RecoverNLockTeam_GuildFortress_C2S implements IC2S {
	// 位置 uuid
	formation:Dictionary<number,string>;
}

export class RecoverNLockTeamR_GuildFortress_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional AOIMemberInfo playerInfo = 2;
	playerInfo?:AOIMemberInfo_GuildFortress_S2C;
}

export class Move_GuildFortress_C2S implements IC2S {
	// 路点
	gridIds:List<number>;
}

export class MoveR_GuildFortress_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional AOIMemberInfo playerInfo = 2;
	playerInfo?:AOIMemberInfo_GuildFortress_S2C;
}

export class Fight_GuildFortress_C2S implements IC2S {
	// 填0打建筑
	targetId?:number;
}

export class FightR_GuildFortress_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional AOIMemberInfo playerInfo = 2;
	playerInfo?:AOIMemberInfo_GuildFortress_S2C;

	// 如果拆塔则返回空
	battleUuid?:string;

	//    optional uint32 result = 4;
	result?:number;
}

export class MemberStateBroadcastP_GuildFortress_S2C implements IS2C {
	//    optional AOIMemberInfo member = 1;
	member?:AOIMemberInfo_GuildFortress_S2C;
}

export class GetGridInfo_GuildFortress_C2S implements IC2S {
	//    optional uint32 gridId = 1;
	gridId?:number;
}

export class GetGridInfoR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional GridInfo info = 2;
	info?:GridInfo_GuildFortress_S2C;
}

export class BroadcastGridInfoP_GuildFortress_S2C implements IS2C {
	//    optional GridInfo info = 1;
	info?:GridInfo_GuildFortress_S2C;
}

export class RecoverNow_GuildFortress_C2S implements IC2S {
}

export class RecoverNowR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional AOIMemberInfo info = 3;
	info?:AOIMemberInfo_GuildFortress_S2C;
}

export class MoveSpeedUp_GuildFortress_C2S implements IC2S {
}

export class MoveSpeedUpR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional AOIMemberInfo info = 3;
	info?:AOIMemberInfo_GuildFortress_S2C;
}

export class ContinueKillBroadcastP_GuildFortress_S2C implements IS2C {
	// 连杀数
	continueKillCount?:number;

	//    optional uint32 playerId = 2;
	playerId?:number;

	//    optional string avatar = 3;
	avatar?:string;

	//    optional string name = 4;
	name?:string;
}

export class ShutdownBroadcastP_GuildFortress_S2C implements IS2C {
	//    optional uint32 winnerId = 1;
	winnerId?:number;

	//    optional string winnerName = 2;
	winnerName?:string;

	//    optional string winnerAvatar = 3;
	winnerAvatar?:string;

	//    optional uint32 loserId = 4;
	loserId?:number;

	//    optional string loserName = 5;
	loserName?:string;

	//    optional string loserAvatar = 6;
	loserAvatar?:string;
}

export class Suicide_GuildFortress_C2S implements IC2S {
}

export class SuicideR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AOIMemberInfo info = 2;
	info?:AOIMemberInfo_GuildFortress_S2C;
}

export class GuildDefeatedP_GuildFortress_S2C implements IS2C {
	//    optional uint32 guildId = 1;
	guildId?:number;

	//    repeated uint32 members = 2;
	members:List<number>;

	// 击败你的蝶屋的id
	killerGuildId?:number;

	// 占领的建筑变成了野外建筑
	gridInfos:List<GridInfo_GuildFortress_S2C>;
}

export class DieEndP_GuildFortress_S2C implements IS2C {
	//    optional AOIMemberInfo info = 1;
	info?:AOIMemberInfo_GuildFortress_S2C;
}

export class RankInfo_GuildFortress_S2C implements IS2C {
	//    optional uint32 rank = 1;
	rank?:number;

	//    optional uint32 id = 2;
	id?:number;

	//    optional uint32 score = 3;
	score?:number;

	//    optional string avatar = 4;
	avatar?:string;

	//    optional string name = 5;
	name?:string;

	//    optional uint32 serverId = 6;
	serverId?:number;

	//玩家的不发
	icon?:string;

	//    optional uint64 fightCap = 8;
	fightCap?:number;
}

export class GetRankInfo_GuildFortress_C2S implements IC2S {
	//    optional uint32 rankType = 1;
	rankType?:number;

	// 0就是获取当前比赛的
	gameId?:number;
}

export class GetRankInfoR_GuildFortress_S2C implements IS2C {
	//    optional uint32 warfieldId = 1;
	warfieldId?:number;

	//    optional uint32 rankType = 2;
	rankType?:number;

	//    repeated RankInfo ranks = 3;
	ranks:List<RankInfo_GuildFortress_S2C>;

	//    optional RankInfo myRanks = 4;
	myRanks?:RankInfo_GuildFortress_S2C;
}

export class WarfieldActivityEndP_GuildFortress_S2C implements IS2C {
	// 公会排名
	guildRank?:number;

	// 公会积分
	guildScore?:number;

	// 个人击杀
	totalKillCount?:number;
}

export class MemberRecord_GuildFortress_S2C implements IS2C {
	//    optional GuildMemberInfo info = 1;
	info?:GuildMemberInfo_GuildFortress_S2C;

	// 击杀次数
	totalKillCount?:number;

	// 攻城次数
	totalCaptureCount?:number;
}

export class GuildMemberFightRecord_GuildFortress_C2S implements IC2S {
}

export class GuildMemberFightRecordR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated MemberRecord records = 2;
	records:List<MemberRecord_GuildFortress_S2C>;
}

export class HistoryGuildMemberFightRecord_GuildFortress_C2S implements IC2S {
	//    optional uint32 gameId = 1;
	gameId?:number;
}

export class HistoryGuildMemberFightRecordR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated MemberRecord records = 2;
	records:List<MemberRecord_GuildFortress_S2C>;
}

export class PersonalFightRecord_GuildFortress_S2C implements IS2C {
	// 发起攻击方 左边
	attacker?:AOIMemberInfo_GuildFortress_S2C;

	// 防守方 右边
	defender?:AOIMemberInfo_GuildFortress_S2C;

	// 发起攻击方的战斗结果 EBattleResult
	fightResult?:number;

	// 战报
	fightUuid?:string;

	// 战斗时间
	dt?:number;
}

export class GetPersonalFightRecord_GuildFortress_C2S implements IC2S {
	//    optional uint32 playerId = 1;
	playerId?:number;

	//    optional uint32 gameId = 2;
	gameId?:number;
}

export class GetPersonalFightRecordR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated PersonalFightRecord records = 2;
	records:List<PersonalFightRecord_GuildFortress_S2C>;
}

export class GuildWinner_GuildFortress_S2C implements IS2C {
	//    optional uint32 gameId = 1;
	gameId?:number;

	//    optional uint32 wafieldId = 2;
	wafieldId?:number;

	//    optional string name = 3;
	name?:string;

	//    optional uint32 serverId = 4;
	serverId?:number;
}

export class GetHistoryWinners_GuildFortress_C2S implements IC2S {
	//    optional bool isMonth = 1;
	isMonth?:boolean;
}

export class GetHistoryWinnersR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated GuildWinner winners = 2;
	winners:List<GuildWinner_GuildFortress_S2C>;
}

export class GuildFortressHeroInfo_GuildFortress_S2C implements IS2C {
	// 英雄
	hero?:Hero_GameDef_S2C;

	// 装备
	equipList:List<Equip_GameDef_S2C>;

	// 护身符
	runeList:List<Rune_GameDef_S2C>;

	// 风物志
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	// 是否存活
	isAlive?:boolean;

	// 武器
	magicalList:List<Magical_GameDef_S2C>;

	// 鱼
	fishList:List<Fish_GameDef_S2C>;

	// 当前血量
	nowHp?:number;

	// 宠物
	vehicle?:VehicleInfo_GameDef_S2C;
}

export class GetGuildFortressHeroInfo_GuildFortress_C2S implements IC2S {
	//    optional uint32 playerId = 1;
	playerId?:number;
}

export class GetGuildFortressHeroInfoR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated GuildFortressHeroInfo heroList = 2;
	heroList:List<GuildFortressHeroInfo_GuildFortress_S2C>;
}

export class GetWarfieldMembers_GuildFortress_C2S implements IC2S {
	//    repeated uint32 playerIds = 1;
	playerIds:List<number>;
}

export class GetWarfieldMembersR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    map<uint32, AOIMemberInfo> infos = 2;
	infos:Dictionary<number,AOIMemberInfo_GuildFortress_S2C>;
}

export class SetAutoCheckIn_GuildFortress_C2S implements IC2S {
	// true 设置 false 取消 
	set?:boolean;
}

export class SetAutoCheckInR_GuildFortress_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//  所在公会是否已经勾选自动报名
	isAutoCheckIn?:boolean;
}