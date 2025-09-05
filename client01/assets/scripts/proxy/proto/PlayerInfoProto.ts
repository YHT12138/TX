// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { PlayerMoney_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, BaseInfo_GameDef_S2C, Hero_GameDef_S2C, ModuleBaseInfo_GameDef_S2C, Fish_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Rune_GameDef_S2C, Magical_GameDef_S2C, VehicleInfo_GameDef_S2C, SReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class RechargeInfo_PlayerInfo_S2C implements IS2C {
	//已充值次数
	count?:number;

	//充值记录【"money": num】
	record?:string;

	//历史总充值
	totalMoney?:number;

	// 月累充金额
	monthTotal?:number;
}

export class PlayerVip_PlayerInfo_S2C implements IS2C {
	//optional int64 vipLevel = 1;
	vipLevel?:number;

	//optional int64 exp = 2;
	exp?:number;

	//已领取的vip等级礼包 【"level":1】
	vipGiftGot?:string;

	//充值相关信息
	rechargeInfo?:RechargeInfo_PlayerInfo_S2C;
}

export class GetPlayerMoney_PlayerInfo_C2S implements IC2S {
}

export class GetPlayerMoneyR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.PlayerMoney playerMoney = 2;
	playerMoney?:PlayerMoney_GameDef_S2C;
}

export class GetPlayerInfo_PlayerInfo_C2S implements IC2S {
}

export class GetPlayerInfoR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional PlayerInfo info = 2;
	info?:PlayerInfo_PlayerInfo_S2C;

	//optional gameDef.PlayerMoney playerMoney = 3;
	playerMoney?:PlayerMoney_GameDef_S2C;

	//optional PlayerVip playerVip = 4;
	playerVip?:PlayerVip_PlayerInfo_S2C;
}

export class PlayerInfoP_PlayerInfo_S2C implements IS2C {
	//optional PlayerInfo info = 1;
	info?:PlayerInfo_PlayerInfo_S2C;

	// 战力变化来源
	source?:string;
}

export class ChangeAvatar_PlayerInfo_C2S implements IC2S {
	// enum.EEntityType.EEntityTypeHero or enum.EEntityType.EEntityTypeItem or EEntityTypeDerma
	type?:number;

	//optional int64 code = 2;
	code?:number;

	// 直接设置头像
	avatar?:string;
}

export class ChangeAvatarR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class ChangeName_PlayerInfo_C2S implements IC2S {
	//optional string name = 1;
	name?:string;
}

export class ChangeNameR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional string name = 2;
	name?:string;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetMonthCardReward_PlayerInfo_C2S implements IC2S {
}

export class GetMonthCardRewardR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class PublicPlayerInfo_PlayerInfo_S2C implements IS2C {
	// 基础信息
	baseInfo?:BaseInfo_GameDef_S2C;

	// 宠物列表
	heroList:List<Hero_GameDef_S2C>;

}

export class GetPublicPlayer_PlayerInfo_C2S implements IC2S {
	//optional int64 playerId  = 1;
	playerId?:number;

	// 模块id，enum.MODULE，默认为0
	moduleId?:number;
}

export class GetPublicPlayerR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional PublicPlayerInfo publicPlayer = 2;
	publicPlayer?:PublicPlayerInfo_PlayerInfo_S2C;
}

export class PushRechargeP_PlayerInfo_S2C implements IS2C {
	//optional PlayerVip playerVipInfo = 1;
	playerVipInfo?:PlayerVip_PlayerInfo_S2C;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class PushPlayerVipP_PlayerInfo_S2C implements IS2C {
	//optional PlayerVip playerVipInfo = 1;
	playerVipInfo?:PlayerVip_PlayerInfo_S2C;
}

export class PushErrorP_PlayerInfo_S2C implements IS2C {
	//@receiveErr = True

	//optional int64 err = 1;
	err?:number;
}

export class PushRewardP_PlayerInfo_S2C implements IS2C {
	//optional uint32 rewardSource = 1;
	rewardSource?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetVipLevelGift_PlayerInfo_C2S implements IC2S {
	//optional int64 vipLevel = 1;
	vipLevel?:number;
}

export class GetVipLevelGiftR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional PlayerVip playerVip = 3;
	playerVip?:PlayerVip_PlayerInfo_S2C;

	//optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class PushBattleCapP_PlayerInfo_S2C implements IS2C {
	//optional int64 fightCap = 1;
	fightCap?:number;
}

export class redeemRewardP_PlayerInfo_S2C implements IS2C {
	//optional gameDef.SClientReward clientReward = 1;
	clientReward?:SClientReward_GameDef_S2C;
}

export class PlayerMoneyInfoP_PlayerInfo_S2C implements IS2C {
	//optional gameDef.PlayerMoney moneyInfo = 1;
	moneyInfo?:PlayerMoney_GameDef_S2C;
}

export class GetBasePlayerInfo_PlayerInfo_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;
}

export class GetBasePlayerInfoR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//基础信息
	baseInfo?:BaseInfo_GameDef_S2C;
}

export class LevelUpRewardP_PlayerInfo_S2C implements IS2C {
	//optional int64 level = 1;
	level?:number;

	//optional int64 oldLevel = 2;
	oldLevel?:number;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class ChangeFrame_PlayerInfo_C2S implements IC2S {
	//optional int64 code = 1;
	code?:number;
}

export class ChangeFrameR_PlayerInfo_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional int64 frameId = 2;
	frameId?:number;
}

export class FrameInfoP_PlayerInfo_S2C implements IS2C {
	//optional uint32 frame = 1;
	frame?:number;

	//optional string frameList = 2;
	frameList?:string;
}

export class OnNewDayP_PlayerInfo_S2C implements IS2C {
}

export class GetMultiTeamPublicPlayer_PlayerInfo_C2S implements IC2S {
	//optional uint32 tPlayerId = 1;
	tPlayerId?:number;

	//optional uint32 moduleId = 2;
	moduleId?:number;

	//optional uint32 entityIndex = 3;
	entityIndex?:number;
}

export class GetMultiTeamPublicPlayerR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional PublicPlayerInfo publicPlayer = 2;
	publicPlayer?:PublicPlayerInfo_PlayerInfo_S2C;
}

export class PlayerInfo_PlayerInfo_S2C implements IS2C {
	//optional int64 playerId = 1;
	playerId?:number;

	//optional string name = 2;
	name?:string;

	//optional int64 level = 3;
	level?:number;

	//optional int64 exp = 4;
	exp?:number;

	//optional int64 fightCap = 5;
	fightCap?:number;

	//optional int64 createDt = 6;
	createDt?:number;

	//optional string avatar = 7;
	avatar?:string;

	//optional string frame = 8;
	frame?:string;

	// 模块基础信息列表
	moduleBaseList:List<ModuleBaseInfo_GameDef_S2C>;

	//optional uint32 roleSecLevel = 10;
	roleSecLevel?:number;

	// 登陆天数
	loginDays?:number;

	// 手机号
	bindPhoneNum?:string;

	// 连续登录天数
	actConLoginDays?:number;
}

export class GetMultiBasePlayerInfos_PlayerInfo_C2S implements IC2S {
	//repeated uint32 playerIds = 1;
	playerIds:List<number>;

	// 是否携带公会信息
	isGuild?:boolean;
}

export class GetMultiBasePlayerInfosR_PlayerInfo_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//基础信息
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class GetFrameList_PlayerInfo_C2S implements IC2S {
}

export class GetFrameListR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional uint32 frame = 2;
	frame?:number;

	//optional string frameList = 3;
	frameList?:string;
}

export class GetGPBasePlayerInfo_PlayerInfo_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	// 游戏服渠道,""表示就是当前游戏渠道
	gamePlatform?:string;
}

export class GetGPBasePlayerInfoR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//基础信息
	baseInfo?:BaseInfo_GameDef_S2C;
}

export class GetGPPublicPlayer_PlayerInfo_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;

	// 游戏服渠道,""表示就是当前游戏渠道
	gamePlatform?:string;
}

export class GetGPPublicPlayerR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional PublicPlayerInfo publicPlayer = 2;
	publicPlayer?:PublicPlayerInfo_PlayerInfo_S2C;
}

export class FishTankInfo_PlayerInfo_S2C implements IS2C {
	//置物坊等级
	level?:number;

	//置物坊所属
	heroUuid?:string;

	// 鱼列表
	fishList:List<Fish_GameDef_S2C>;
}

export class PublicPlayerDetailInfo_PlayerInfo_S2C implements IS2C {
	// 英雄列表
	heroList:List<Hero_GameDef_S2C>;

	// 装备列表
	equipList:List<Equip_GameDef_S2C>;

	// 卡械列表
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	// repeated gameDef.Fashion fashionList		 repeated gameDef.Horse horseList		 repeated gameDef.RoleSkill roleSkillList		
	// 护身符列表
	runeList:List<Rune_GameDef_S2C>;

	// repeated gameDef.Fashion fashionList		 repeated gameDef.Horse horseList		 repeated gameDef.RoleSkill roleSkillList		
	// 武器列表
	magicalList:List<Magical_GameDef_S2C>;

	// repeated gameDef.Fashion fashionList		 repeated gameDef.Horse horseList		 repeated gameDef.RoleSkill roleSkillList		
	// 置物坊列表
	fishTanks:List<FishTankInfo_PlayerInfo_S2C>;

	// repeated gameDef.Fashion fashionList		 repeated gameDef.Horse horseList		 repeated gameDef.RoleSkill roleSkillList		
	// 宠物列表
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class GetPublicPlayerDetailInfo_PlayerInfo_C2S implements IC2S {
	//optional int64 playerId  = 1;
	playerId?:number;

	// 模块id，enum.MODULE，默认为0
	moduleId?:number;
}

export class RankInfo_PlayerInfo_S2C implements IS2C {
	// 竞技场
	arenaRank?:number;

	// 精英赛
	eliteArenaRank?:number;
}

export class GetPublicPlayerDetailInfoR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err                        = 1;
	err?:number;

	//optional PublicPlayerDetailInfo detailInfo = 2;
	detailInfo?:PublicPlayerDetailInfo_PlayerInfo_S2C;

}

export class GetPublicPlayerMaster_PlayerInfo_C2S implements IC2S {
	//optional uint32 playerId = 1;
	playerId?:number;

	//optional uint32 moduleId = 2;
	moduleId?:number;
}

export class GetPublicPlayerMasterR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional PublicPlayerInfo publicPlayer = 2;
	publicPlayer?:PublicPlayerInfo_PlayerInfo_S2C;

	// 当前打工资源
	gives:List<SReward_GameDef_S2C>;

	// 玩家身份 enum.FriendPetIdentity
	identity?:number;
}

export class GetPublicPlayers_PlayerInfo_C2S implements IC2S {
	//repeated int64 playerIds  = 1;
	playerIds:List<number>;

	// 模块id，enum.MODULE，默认为0
	moduleId?:number;
}

export class GetPublicPlayersR_PlayerInfo_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated PublicPlayerInfo publicPlayers = 2;
	publicPlayers:List<PublicPlayerInfo_PlayerInfo_S2C>;
}

export class MasterInfo_PlayerInfo_S2C implements IS2C {
	//optional PublicPlayerInfo publicPlayer = 1;
	publicPlayer?:PublicPlayerInfo_PlayerInfo_S2C;

	// 当前打工资源
	gives:List<SReward_GameDef_S2C>;

	// 玩家身份 enum.FriendPetIdentity
	identity?:number;

	// 哪个玩家的主人
	playerId?:number;
}

export class GetPublicPlayerMasters_PlayerInfo_C2S implements IC2S {
	//repeated uint32 playerIds = 1;
	playerIds:List<number>;

	//optional uint32 moduleId = 2;
	moduleId?:number;
}

export class GetPublicPlayerMastersR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated MasterInfo masterInfos = 2;
	masterInfos:List<MasterInfo_PlayerInfo_S2C>;
}

export class GetBindPhoneCheckInfo_PlayerInfo_C2S implements IC2S {
	//optional uint32 maxCheckRechargeDay = 1;
	maxCheckRechargeDay?:number;
}

export class GetBindPhoneCheckInfoR_PlayerInfo_S2C implements IS2C {
	// 创角天数
	createRoleDay?:number;

	// 最近连续充值天数
	continueRechargeDay?:number;

	// 累计充值金额
	tRechargeMoney?:number;

	// 累计充值笔数
	tRechargeN?:number;

	// 累计在线时长
	tOnlineTime?:number;

	// 最高星级武将
	hHeroStar?:number;

	// 主线关卡
	sectionId?:number;

	// 本服竞技场
	tArenaChallengeN?:number;

	// 峡谷守卫
	hCanyonStageId?:number;

	// 怯之鬼
	hAbyssMazeLayer?:number;

	// 最近连续登入天数
	continueLoginDay?:number;
}

export class SureBindPhoneSuccess_PlayerInfo_C2S implements IC2S {
	// 创角天数
	createRoleDay?:number;

	// 最近连续充值天数
	continueRechargeDay?:number;

	// 累计充值金额
	tRechargeMoney?:number;

	// 累计充值笔数
	tRechargeN?:number;

	// 累计在线时长
	tOnlineTime?:number;

	// 最高星级队士
	hHeroStar?:number;

	// 主线关卡
	sectionId?:number;

	// 本服竞技场
	tArenaChallengeN?:number;

	// 峡谷守卫
	hCanyonStageId?:number;

	// 怯之鬼
	hAbyssMazeLayer?:number;

	// 手机号
	bindPhoneNum?:string;

	// 最近连续登入天数
	continueLoginDay?:number;
}

export class SureBindPhoneSuccessR_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class PushRechargeSuccessP_PlayerInfo_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional string orderId = 2;
	orderId?:string;
}

export class PushPlatformGiftP_PlayerInfo_S2C implements IS2C {
}