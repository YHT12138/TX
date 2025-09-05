// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SReward_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, PetMailPlayerInfo_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class TimesInfo_FriendPet_S2C implements IS2C {
	// 剩余互动次数
	interactTimes?:number;

	// 剩余求救次数
	askHelpTimes?:number;

	// 剩余抓捕次数
	catchTimes?:number;

	// 剩余反叛次数
	rebelTimes?:number;

	// 当天已求救玩家
	askHelpIds:List<number>;

	// 上次求救失败时间
	lAskHelpDt?:number;

	// 当天已购买抓捕次数
	buyCatchTimes?:number;
}

export class PetReocrd_FriendPet_S2C implements IS2C {
	//optional uint64 dt = 1;
	dt?:number;

	// 记录类型 enum.FriendPetRecordType
	type?:number;

	// 互动id
	id?:number;

	// 战斗结果 enum.EBattleResult
	result?:number;

	// 主人
	master?:EntityInfo_FriendPet_S2C;

	// 仆从
	pet?:EntityInfo_FriendPet_S2C;

	// 第三方
	other?:EntityInfo_FriendPet_S2C;
}

export class PetInfo_FriendPet_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 抓捕时间
	catchDt?:number;

	// 上次互动时间
	lInteractDt?:number;

	// 互动等记录 废弃，前端请求获取的时候才拉取列表
	petRecords:List<PetReocrd_FriendPet_S2C>;

	// 上次获取奖励时间
	lGotRewardDt?:number;
}

export class WorkInfo_FriendPet_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	// 身份
	identity?:number;

	// 对方信息
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional uint64 startDt = 4;
	startDt?:number;

	//optional uint64 endDt = 5;
	endDt?:number;

	// 奖励
	rewards:List<SReward_GameDef_S2C>;

	// enum.FriendPetWorkEndReason  结束原因
	reason?:number;
}

export class GetFriendPetInfo_FriendPet_C2S implements IC2S {
}

export class GetFriendPetInfoR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	// 主人
	master?:PetInfo_FriendPet_S2C;

	// 仆从
	petInfos:List<PetInfo_FriendPet_S2C>;

	// 已结束工作
	workInfos:List<WorkInfo_FriendPet_S2C>;
}

export class SelectPetInfo_FriendPet_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 主人信息
	masterInfo?:BaseInfo_GameDef_S2C;

	// 仆从数量
	petNum?:number;
}

export class SelectPetList_FriendPet_C2S implements IC2S {
}

export class SelectPetListR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated SelectPetInfo petInfos = 2;
	petInfos:List<SelectPetInfo_FriendPet_S2C>;

	// 最近一次刷新时间
	lRefreshDt?:number;
}

export class CatchPet_FriendPet_C2S implements IC2S {
	// 仆从 or 主人id
	playerId?:number;
}

export class CatchPetR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	// 仆从
	petInfos:List<PetInfo_FriendPet_S2C>;
}

export class AskForHelp_FriendPet_C2S implements IC2S {
	//optional uint64 playerId = 1;
	playerId?:number;
}

export class AskForHelpR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	// 主人
	master?:PetInfo_FriendPet_S2C;
}

export class Rebel_FriendPet_C2S implements IC2S {
}

export class RebelR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	// 主人
	master?:PetInfo_FriendPet_S2C;
}

export class ReleasePet_FriendPet_C2S implements IC2S {
	//optional uint64 playerId = 1;
	playerId?:number;
}

export class ReleasePetR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 仆从
	petInfos:List<PetInfo_FriendPet_S2C>;
}

export class Interact_FriendPet_C2S implements IC2S {
	// 仆从 or 主人id
	playerId?:number;

	// 互动类型
	id?:number;
}

export class InteractR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	// 主人
	master?:PetInfo_FriendPet_S2C;

	// 仆从
	petInfos:List<PetInfo_FriendPet_S2C>;

	//optional gameDef.SClientReward clientReward = 5;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetWorkRewards_FriendPet_C2S implements IC2S {
	//repeated string uuids = 1;
	uuids:List<string>;
}

export class GetWorkRewardsR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 已结束工作
	workInfos:List<WorkInfo_FriendPet_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class WorkEndP_FriendPet_S2C implements IS2C {
	// 已结束工作 (增量)
	workInfos:List<WorkInfo_FriendPet_S2C>;
}

export class WorkNewRecordP_FriendPet_S2C implements IS2C {
	// 对方playerId
	playerId?:number;

	//repeated PetReocrd petRecords = 2;
	petRecords:List<PetReocrd_FriendPet_S2C>;
}

export class EntityInfo_FriendPet_S2C implements IS2C {
	//optional uint64 playerId = 1;
	playerId?:number;

	//optional string name = 2;
	name?:string;
}

export class MasterChangeP_FriendPet_S2C implements IS2C {
	// 主人
	master?:PetInfo_FriendPet_S2C;
}

export class GetRecords_FriendPet_C2S implements IC2S {
}

export class GetRecordsR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated PetReocrd petRecords = 2;
	petRecords:List<PetReocrd_FriendPet_S2C>;
}

export class BroadcastRecord_FriendPet_S2C implements IS2C {
	// 唯一id
	id?:number;

	//optional uint64 dt = 2;
	dt?:number;

	// 互动发起方
	interactor?:BaseInfo_GameDef_S2C;

	//optional uint32 likeNum = 4;
	likeNum?:number;

	// 互动id
	interactId?:number;

	// 广播给的content
	content?:string;

	// 点赞人名字, 不全给
	names:List<string>;
}

export class LikeCountInfo_FriendPet_S2C implements IS2C {
	// 剩余有奖励的点赞次数
	likeRewardCount?:number;

	// 点赞次数
	likeCount?:number;

	// 获赞次数
	likedCount?:number;

	// 当天已点赞的记录id
	likeRecords:List<number>;
}

export class GetBroadcastRecords_FriendPet_C2S implements IC2S {
}

export class GetBroadcastRecordsR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated BroadcastRecord records = 2;
	records:List<BroadcastRecord_FriendPet_S2C>;

	//optional LikeCountInfo countInfo = 3;
	countInfo?:LikeCountInfo_FriendPet_S2C;
}

export class Like_FriendPet_C2S implements IC2S {
	//optional uint64 id = 1;
	id?:number;
}

export class LikeR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated BroadcastRecord records = 2;
	records:List<BroadcastRecord_FriendPet_S2C>;

	//optional LikeCountInfo countInfo = 3;
	countInfo?:LikeCountInfo_FriendPet_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BuyCatchTimes_FriendPet_C2S implements IC2S {
	//optional uint32 times = 1;
	times?:number;
}

export class BuyCatchTimesR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TimesInfo timesInfo = 2;
	timesInfo?:TimesInfo_FriendPet_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetCurWorkRewards_FriendPet_C2S implements IC2S {
	// 仆从id
	petIds:List<number>;
}

export class GetCurWorkRewardsR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 仆从
	petInfos:List<PetInfo_FriendPet_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RevengeInfo_FriendPet_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional EntityInfo pet = 2;
	pet?:EntityInfo_FriendPet_S2C;

	//optional uint64 dt = 3;
	dt?:number;
}

export class GetRevengeList_FriendPet_C2S implements IC2S {
}

export class GetRevengeListR_FriendPet_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated RevengeInfo revengeInfos = 2;
	revengeInfos:List<RevengeInfo_FriendPet_S2C>;
}

export class MailEntityInfo_FriendPet_S2C implements IS2C {
	//optional uint64 playerId = 1;
	playerId?:number;

	//optional string name = 2;
	name?:string;

	//optional gameDef.PetMailPlayerInfo info = 3;
	info?:PetMailPlayerInfo_GameDef_S2C;
}

export class PetMailInfo_FriendPet_S2C implements IS2C {
	// 邮件id
	uuid?:string;

	// 记录类型 enum.FriendPetMailType
	type?:number;

	// 战斗结果 enum.EBattleResult 0 1
	result?:number;

	// 发送时间戳
	sendTime?:number;

	// 过期时间戳
	expireTime?:number;

	// 邮件状态 enum.FriendPetMailStatus
	status?:number;

	// 主人 拉取列表的时候为空，只在ReadMail接口调用的时候才会填入内容
	master?:MailEntityInfo_FriendPet_S2C;

	// 仆从 同上
	pet?:MailEntityInfo_FriendPet_S2C;

	// 另一个主人 同上
	otherMaster?:MailEntityInfo_FriendPet_S2C;

	// 战报id
	battleUuid?:string;
}

export class GetPetMailList_FriendPet_C2S implements IC2S {
}

export class GetPetMailListR_FriendPet_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated PetMailInfo mailList = 2;
	mailList:List<PetMailInfo_FriendPet_S2C>;
}

export class ReadPetMail_FriendPet_C2S implements IC2S {
	// 邮件id 为空表示一键已读
	uuid?:string;
}

export class ReadPetMailR_FriendPet_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional PetMailInfo petMail = 2;
	petMail?:PetMailInfo_FriendPet_S2C;
}

export class DelPetMail_FriendPet_C2S implements IC2S {
	//为空表示一键删除
	uuid?:string;
}

export class DelPetMailR_FriendPet_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated string delList = 2;
	delList:List<string>;
}

export class NewMailP_FriendPet_S2C implements IS2C {
	//optional PetMailInfo newMail = 1;
	newMail?:PetMailInfo_FriendPet_S2C;
}