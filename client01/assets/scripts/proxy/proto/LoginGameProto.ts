// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { GetPlayerItemR_Bag_S2C } from "./BagProto";
import { GetPlayerInfoR_PlayerInfo_S2C } from "./PlayerInfoProto";
import { GetUserGashaponInfosR_Gashapon_S2C } from "./GashaponProto";
import { GetSummonerInfoR_Summoner_S2C } from "./SummonerProto";
import { GetSecondAchievementTaskR_Task_S2C, GetTaskModuleInfoR_Task_S2C } from "./TaskProto";
import { GetHangUpSystemInfoR_HangUpSystem_S2C, DealOfflineHangUpR_HangUpSystem_S2C } from "./HangUpSystemProto";
import { GetHeroInfoR_Hero_S2C, GetHeroCommonInfoR_Hero_S2C } from "./HeroProto";
import { GetEquipInfoR_Equip_S2C } from "./EquipProto";
import { GetFriendListR_Friend_S2C, GetRequestListR_Friend_S2C, GetRecommendListR_Friend_S2C, GetFriendGoodsInfoR_Friend_S2C, GetFriendPetCanInfoR_Friend_S2C } from "./FriendProto";
import { List } from "../../extension/basecore/List";


export class LoginGame_LoginGame_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	//optional string username = 2;
	username?:string;

	//optional string name = 3;
	name?:string;

	//optional string sessionkey = 4;
	sessionkey?:string;

	//optional string deviceId = 5;
	deviceId?:string;

	//optional string codeVersion = 6;
	codeVersion?:string;
}

export class LoginGameR_LoginGame_S2C implements IS2C {
	//@receiveErr = True

	//optional int32 err = 1;
	err?:number;

	//optional uint64 sysDt = 2;
	sysDt?:number;

	//时区
	timeZone?:string;

	//开服时间, 0表示未设置，跟开服时间相关的功能均不开启
	serverOpenDt?:number;

	// 上次离线时间
	offlineTime?:number;

	// 是否已创号(修改角色名)
	isCreated?:boolean;

	// 单服标志
	singleSign?:boolean;

	// 初始主角code
	initRoleCode?:number;

	// 所属战区id
	zoneId?:number;

	// 服务端代码版本
	codeVersion?:string;

	// 配置版本
	configVersion?:string;

	// 付费活动开关
	rechargeSwitch?:boolean;
}

export class GetGuideInfo_LoginGame_C2S implements IC2S {
}

export class GetGuideInfoR_LoginGame_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//新手内容
	guide?:string;

	// 是否跑过新手
	guideFlag?:boolean;

	// 客户端缓存信息
	localStorage:Dictionary<string,CacheInfo_LoginGame_S2C>;
}

export class SetGuideInfo_LoginGame_C2S implements IC2S {
	//新手内容
	guide?:string;
}

export class SetGuideInfoR_LoginGame_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class Ping_LoginGame_C2S implements IC2S {
	// 直播状态
	liveState?:number;
}

export class PingR_LoginGame_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional uint64 sysDt = 2;
	sysDt?:number;
}

export class GetServerInfo_LoginGame_C2S implements IC2S {
}

export class GetServerInfoR_LoginGame_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional uint64 sysDt = 2;
	sysDt?:number;

	//时区
	timeZone?:string;

	//开服时间, 0表示未设置，跟开服时间相关的功能均不开启
	serverOpenDt?:number;

	// 单服标志
	singleSign?:boolean;
}

export class SelectInitRole_LoginGame_C2S implements IC2S {
	// // 初始主角code
	initRoleCode?:number;
}

export class SelectInitRoleR_LoginGame_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class RechargeSwitchP_LoginGame_S2C implements IS2C {
	//optional bool rechargeSwitch = 1;
	rechargeSwitch?:boolean;
}

export class GetLoginGameCommonInfo_LoginGame_C2S implements IC2S {
	//repeated CommonRequestInfo requestList = 1;
	requestList:List<CommonRequestInfo_LoginGame_S2C>;
}

export class GetLoginGameCommonInfoR_LoginGame_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional bag.GetPlayerItemR playerItem = 2;
	playerItem?:GetPlayerItemR_Bag_S2C;

	//optional playerInfo.GetPlayerInfoR playerInfo = 3;
	playerInfo?:GetPlayerInfoR_PlayerInfo_S2C;

	//optional gashapon.GetUserGashaponInfosR userGashaponInfos = 4;
	userGashaponInfos?:GetUserGashaponInfosR_Gashapon_S2C;

	//optional summoner.GetSummonerInfoR summonerInfo = 5;
	summonerInfo?:GetSummonerInfoR_Summoner_S2C;

	//optional task.GetSecondAchievementTaskR secondAchievementTask = 6;
	secondAchievementTask?:GetSecondAchievementTaskR_Task_S2C;

	//optional hangUpSystem.GetHangUpSystemInfoR hangUpSystemInfo = 7;
	hangUpSystemInfo?:GetHangUpSystemInfoR_HangUpSystem_S2C;

	//optional hero.GetHeroInfoR heroInfo = 8;
	heroInfo?:GetHeroInfoR_Hero_S2C;

	//optional hero.GetHeroCommonInfoR heroCommonInfo = 9;
	heroCommonInfo?:GetHeroCommonInfoR_Hero_S2C;

	//optional equip.GetEquipInfoR equipInfo = 10;
	equipInfo?:GetEquipInfoR_Equip_S2C;

	//optional GetGuideInfoR guideInfo = 11;
	guideInfo?:GetGuideInfoR_LoginGame_S2C;

	//optional hangUpSystem.DealOfflineHangUpR offlineHangUp = 12;
	offlineHangUp?:DealOfflineHangUpR_HangUpSystem_S2C;

	//optional friend.GetFriendListR friendList = 13;
	friendList?:GetFriendListR_Friend_S2C;

	//optional friend.GetRequestListR requestList = 14;
	requestList?:GetRequestListR_Friend_S2C;

	//optional friend.GetRecommendListR recommendList = 15;
	recommendList?:GetRecommendListR_Friend_S2C;

	//optional friend.GetFriendGoodsInfoR friendGoodsInfo = 16;
	friendGoodsInfo?:GetFriendGoodsInfoR_Friend_S2C;

	//optional friend.GetFriendPetCanInfoR friendPetCanInfo = 17;
	friendPetCanInfo?:GetFriendPetCanInfoR_Friend_S2C;

	//optional task.GetTaskModuleInfoR taskInfo = 18;
	taskInfo?:GetTaskModuleInfoR_Task_S2C;
}

export class CommonRequestInfo_LoginGame_S2C implements IS2C {
	//optional string module = 1;
	module?:string;

	//optional string oper   = 2;
	oper?:string;
}

export class CacheInfo_LoginGame_S2C implements IS2C {
	//optional string value = 2;
	value?:string;

	// 过期时间戳，0 表示不过期
	dt?:number;
}

export class SetLocalStorage_LoginGame_C2S implements IC2S {
	//optional string key = 1;
	key?:string;

	//optional CacheInfo info = 2;
	info?:CacheInfo_LoginGame_S2C;
}

export class SetLocalStorageR_LoginGame_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}