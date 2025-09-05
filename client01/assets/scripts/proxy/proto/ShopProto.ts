// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum ShopType_Shop_Enum 
{
	ShopTypeArena = 2,		//竞技场商店
	ShopTypeGuild = 3,		//公会商店
	ShopTypeRefresh = 4,		//刷新商店
	ShopTypeTeamArena = 6,		//组队竞技场商店
	ShopTypeExpedition = 7,		//远征商店
	ShopTypeTeamExpedition = 8,		//组队副本
	ShopTypeDecompose = 9,		//分解商店
	ShopTypeRaceGashapon = 10,		//时空招募商店
	ShopTypeSmithy = 11,		//铁匠铺商店
	ShopTypeShare = 12,		//分享商店
	ShopTypeHeroChallenge = 13,		//英雄挑战商店
	ShopTypeManor = 14,		//矿战商店
	ShopTypePeakWar = 15,		//巅峰战场商店
	ShopTypeHeroSpirit = 16,		//英魂商店
	ShopTypeNationalDay = 17,		//国庆商店
	ShopTypeHorseRacing = 18,		//赛马商店
	ShopTypeStormWar = 19,		//风暴战场商店
	ShopTypeDecomposeEquip = 20,		//宠物主角装备分解商店
	ShopTypeDecomposeFashion = 21,		//时装分解商店
	ShopTypeDecomposeHorse = 22,		//坐骑装备分解商店
	ShopTypeWildBoss = 24,		//野外boss商店
	ShopTypePetChallenge = 25,		//宠物挑战
	ShopTypePetShop = 26,		//宠物商店
	ShopTypeArenaShop = 27,		//竞技商店
	ShopTypeFairArenaShop = 28,		//3v3竞技商店
	ShopTypeSkin = 29,		//皮肤商店
	ShopTypeAppearance = 30,		//外观商店，替代坐骑跟时装商店
	ShopTypeAncientRuin = 31,		//荒古遗迹商店
	ShopTypeGashapon = 32,		//招募令商店
	ShopTypeToyGash = 33,		//风物志抽奖道具商店
	ShopTypeMaterial = 34,		//材料商店
	ShopTypeMystery = 35,		//神秘商店
	ShopTypeFestivalActivity = 36,		//节日活动商店
	ShopTypeDerma = 37,		//皮肤商店
	ShopTypeBait = 38,		//鱼饵商店
	ShopTypeNihility = 39,		//小游戏商店
	ShopTypeHonour = 40,		//荣耀商店
	ShopTypeEliminationArena = 41,		//武神商店
}



export enum ShopWorkType_Shop_Enum 
{
	Common = 1,		//普通商城
	FreeAndBuyRefresh = 2,		//刷新商城（免费刷新兼购买刷新）
	NoneGridRefresh = 4,		//刷新商城（刷新规则与FreeAndBuyRefresh不同）
	Drop = 5,		//概率掉落
	CycleRefresh = 6,		//按轮次自动刷新， 支持购买刷新
}



export enum ShopItemUnlockType_Shop_Enum 
{
	None = 0,		//无锁
	Level = 1,		//等级解锁
	Vip = 2,		//vip等级
	ArenaRank = 3,		//竞技场排名
	GuildLevel = 4,		//公会等级
	TeamArenaRank = 6,		//组队竞技场排名
	ServerOpenDay = 7,		//开服n天解锁
}



export enum ShopBuyLimitType_Shop_Enum 
{
	Unlimit = 0,		//无限购
	Daily = 1,		//每天限购
	Week = 2,		//每周限购
	Month = 3,		//每月限购
	Year = 4,		//每年限购
	Career = 5,		//生涯限购
	Qualifying = 6,		//排位赛赛季限购
}



export class SBuyRecord_Shop_S2C implements IS2C {
	//商品id
	id?:number;

	//已购买次数
	num?:number;

	//格子id
	grid?:number;
}

export class SShopInfo_Shop_S2C implements IS2C {
	//购买记录
	buyRecords:List<SBuyRecord_Shop_S2C>;

	// 剩余免费刷新次数
	count?:number;

	// 今日已购买刷新次数
	buyCount?:number;

	// 上次回复时间
	lRCD?:number;

	//optional AutoBuyInfo autoBuyInfo = 5;
	autoBuyInfo?:AutoBuyInfo_Shop_S2C;

	// 看广告刷新次数
	adRefreshTimes?:number;

	// 看广告刷新时间
	adRefreshDt?:number;
}

export class GetShopInfo_Shop_C2S implements IC2S {
	//商店类型
	type?:number;
}

export class GetShopInfoR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;
}

export class BuyGoods_Shop_C2S implements IC2S {
	//商品id
	id?:number;

	//购买数量
	num?:number;

	//商店类型
	type?:number;

	//格子
	grid?:number;
}

export class BuyGoodsR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RefreshGoods_Shop_C2S implements IC2S {
	//optional uint32 type = 1;
	type?:number;
}

export class RefreshGoodsR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ShopRefreshP_Shop_S2C implements IS2C {
	//optional uint32 type = 1;
	type?:number;
}

export class BuyInfo_Shop_S2C implements IS2C {
	//商品id
	id?:number;

	//购买数量
	num?:number;

	//格子
	grid?:number;
}

export class BuyGoodsBatch_Shop_C2S implements IC2S {
	//商店类型
	type?:number;

	//repeated BuyInfo goods = 2;
	goods:List<BuyInfo_Shop_S2C>;
}

export class BuyGoodsBatchR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class SetAutoBuyGoods_Shop_C2S implements IC2S {
	//商店类型
	type?:number;

	//repeated uint32 autoBuyIds = 2;
	autoBuyIds:List<number>;
}

export class SetAutoBuyGoodsR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;
}

export class SetAutoSwitch_Shop_C2S implements IC2S {
	//商店类型
	type?:number;

	//optional bool autoSwitch = 2;
	autoSwitch?:boolean;
}

export class SetAutoSwitchR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;
}

export class AutoBuyInfo_Shop_S2C implements IS2C {
	//repeated uint32 autoBuyIds = 1;
	autoBuyIds:List<number>;

	//optional bool autoSwitch = 2;
	autoSwitch?:boolean;

	//optional uint64 autoBuyDt = 3;
	autoBuyDt?:number;
}

export class RefreshGoodsByAD_Shop_C2S implements IC2S {
	//optional uint32 type = 1;
	type?:number;
}

export class RefreshGoodsByADR_Shop_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//商店信息
	shopInfo?:SShopInfo_Shop_S2C;
}