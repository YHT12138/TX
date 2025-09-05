// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EChatStatus_Chat_Enum 
{
	Zero = 0,		//填充0
	EChatStatusUnread = 1,		//未读
	EChatStatusRead = 2,		//已读
}



export enum EChatChannelType_Chat_Enum 
{
	Zero = 0,		//填充0
	EChatChannelTypeWorld = 1,		//世界频道
	EChatChannelTypeGuild = 2,		//公会频道
	EChatChannelTypeSystem = 3,		//系统频道
	EChatChannelTypePrivate = 4,		//私聊频道
	SameServer = 5,		//同服频道(转为综合频道)
	EChatChannelTypeZone = 6,		//跨服频道
	EChatChannelNewZone = 7,		//新战区频道
	EChatChannelTeam = 8,		//小队频道
	EChatChannelEliteArena = 9,		//精英赛频道
}



export enum ChatMsgSourceType_Chat_Enum 
{
	Zero = 0,
	Player = 1,		//玩家
	System = 2,		//系统
}



export enum EChatSendCheckType_Chat_Enum 
{
	Zero = 0,
	None = 1,		//不检查
	Level = 2,		//等级检查
	Length = 3,		//长度检查
	LevelAndLength = 4,		//等级和长度检查
}



export enum EContentFilterType_Chat_Enum 
{
	Zero = 0,
	PublicChannel = 1,		//公屏/世界
	PrivateChannel = 2,		//私聊
	ChangeName = 3,		//改名
}



export enum EChatJumpType_Chat_Enum 
{
	Zero = 0,
	JumpModule = 1,		//跳转到模块
	ShowInfo = 2,		//显示信息
}



export enum ChatFilterResult_Chat_Enum 
{
	Normal = 0,		//正常
	Shield = 1,		//屏蔽
	Warning = 2,		//警告
}



export enum ChatTeamModule_Chat_Enum 
{
	TeamArena = 2001,		//组队竞技场
	TeamExpedition = 2301,		//组队副本
}



export enum ChatTeamState_Chat_Enum 
{
	CreateChat = 1,		//创建
	DisMiss = 2,		//解散
	Join = 3,		//加入
}



export enum BroadcastType_Chat_Enum 
{
	System = 1,		//系统广播
	HeroUpStar = 2,		//英雄升星
	GuildWarStart = 3,		//公会战开启广播
	GuildWarFirstRank = 4,		//公会战排名第一
	ArenaRankChangeFirst = 8,		//竞技场排名获得第一
	ServerBossOpen = 12,		//世界BOSS开启
	ServerBossKill = 13,		//世界BOSS击杀
	ChallengeChampion = 24,		//冠军之路
	TeamExpedition = 25,		//组队副本创建队伍
	TeamExpeditionInvite = 26,		//组队副本私聊邀请
	TeamArena = 27,		//组队竞技场创建队伍
	TeamArenaInvite = 28,		//组队竞技场私聊邀请
	TeamExpeditionFirstPass = 29,		//组队副本首通
	JoinGuildInvitation = 30,		//公会招募广播
	ExtremeBattle = 31,		//限时挑战第n关
	ServerBossFirstRank = 32,		//世界boss第一名
	LowerGashaponFiveHero = 33,		//低抽获得五星某个英雄
	FriendGashaponFiveHero = 34,		//友情抽取获得五星某个英雄
	HighGashaponFiveHero = 35,		//高抽获得五星某个英雄
	RaceGashaponFiveHero = 36,		//种族抽取获得五星某个英雄
	EliteArenaEnter = 37,		//进入精英赛
	EliteArenaVote = 38,		//精英赛投票
	Mimesis = 40,		//拟态幻境创建队伍
	MimesisFirstPass = 41,		//拟态幻境首通
	FriendPetDaSan = 42,		//仆从互动广播_打赏仆从
	FriendPetSuiShenShaBao = 43,		//仆从互动广播_随身沙包
	FriendPetBianChi = 44,		//仆从互动广播_鞭挞仆从
	FriendPetMingRiZhiXing = 45,		//仆从互动广播_明日之星
	FriendPetGanJinShiZu = 46,		//仆从互动广播_干劲十足
	FriendPetMoYuDaGun = 47,		//仆从互动广播_摸鱼打滚
	FriendPetEZuoJu = 48,		//仆从互动广播_恶作剧
	FriendPetZengSongXianHua = 49,		//仆从互动广播_赠送鲜花
}



export class SChatMsg_Chat_S2C implements IS2C {
	//消息id
	msgId?:number;

	//消息类型
	channelType?:number;

	//发送时间
	sendDt?:number;

	//消息内容
	content?:string;

	//消息发送者
	fromPlayer?:BaseInfo_GameDef_S2C;

	// 消息接收者
	toPlayer?:BaseInfo_GameDef_S2C;

	// 消息来源类型, enum.ChatMsgSourceType
	sourceType?:number;

	// 消息内容若是广播配置定义，则填写对应的广播类型
	broadcastId?:number;

	// 消息参数json字符串
	params?:string;

	//组队Id
	teamId?:number;

	//模块Id
	moduleId?:number;
}

export class ChatListInfo_Chat_S2C implements IS2C {
	//optional uint64 playerId = 1;
	playerId?:number;

	// 打开聊天窗口的时间戳
	dt?:number;
}

export class GetChatList_Chat_C2S implements IC2S {
	//本地最旧的消息id
	msgId?:number;

	// 消息类型 enum.EChatChannelType
	channelType?:number;

	//模块Id
	moduleId?:number;

	//组队Id
	teamId?:number;
}

export class GetChatListR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated SChatMsg messageList = 2;
	messageList:List<SChatMsg_Chat_S2C>;

	//repeated ChatListInfo chatList = 3;
	chatList:List<ChatListInfo_Chat_S2C>;

	// 未读最大消息id
	unReadMaxMsgId?:number;
}

export class SendMessage_Chat_C2S implements IC2S {
	//消息类型enum.EChatChannelType
	channelType?:number;

	//玩家id
	playerId?:number;

	//消息内容
	content?:string;

	// enum.EChatSendCheckType
	checkType?:number;

	// 参数数组json压缩字符串，系统信息才会用上
	params?:string;

	//组队Id，战区聊天用，目前x7用不上
	teamId?:number;

	//模块Id，战区聊天用，目前x7用不上
	moduleId?:number;
}

export class SendMessageR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;
}

export class NewMessageP_Chat_S2C implements IS2C {
	//下推消息列表
	message?:SChatMsg_Chat_S2C;
}

export class BroadcastP_Chat_S2C implements IS2C {
	//广播触发时间
	beginTime?:number;

	//广播内容
	content?:string;
}

export class ReadMsg_Chat_C2S implements IC2S {
	// 玩家id
	playerId?:number;

	// 私聊玩家id
	chatPlayerId?:number;

	// 该玩家已读消息的最大消息id
	msgId?:number;

	// 要阅读的频道
	channelType?:number;
}

export class ReadMsgR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class AddChatList_Chat_C2S implements IC2S {
	//optional uint64 tPlayerId = 1;
	tPlayerId?:number;
}

export class AddChatListR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated ChatListInfo chatList = 2;
	chatList:List<ChatListInfo_Chat_S2C>;
}

export class RemoveChatList_Chat_C2S implements IC2S {
	// 当playerId为0时表示清除所有的私聊窗口
	tPlayerId?:number;
}

export class RemoveChatListR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated ChatListInfo chatList = 2;
	chatList:List<ChatListInfo_Chat_S2C>;
}

export class DeleteChatMsgP_Chat_S2C implements IS2C {
	// 需要删除的聊天消息
	msgIds:List<number>;
}

export class GetServerBlackList_Chat_C2S implements IC2S {
}

export class GetServerBlackListR_Chat_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated uint64 playerIdList = 2;
	playerIdList:List<number>;
}

export class ServerBlackListP_Chat_S2C implements IS2C {
	//repeated uint64 playerIdList = 1;
	playerIdList:List<number>;
}

export class ChatTeamInfoP_Chat_S2C implements IS2C {
	//enum.ChatTeamState
	state?:number;

	//optional uint32 moduleId = 2;
	moduleId?:number;

	//optional uint64 teamId = 3;
	teamId?:number;
}