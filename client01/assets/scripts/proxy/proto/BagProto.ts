// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Equip_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, TimeItem_GameDef_S2C, SReward_GameDef_S2C, PlayerMoney_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class Item_Bag_S2C implements IS2C {
	//optional int64 code = 1;
	code?:number;

	//optional int64 num = 2;
	num?:number;

	// 获取的时间
	dt?:number;

	// 过期时间
	expiredDt?:number;

	// 获取该道具时玩家等级
	playerLevel?:number;
}

export class GetPlayerItem_Bag_C2S implements IC2S {
}

export class GetPlayerItemR_Bag_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//道具列表
	items:List<Item_Bag_S2C>;
}

export class GetPlayerEquip_Bag_C2S implements IC2S {
}

export class GetPlayerEquipR_Bag_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//装备列表
	equips:List<Equip_GameDef_S2C>;
}

export class ExpandEquipBag_Bag_C2S implements IC2S {
}

export class ExpandEquipBagR_Bag_S2C implements IS2C {
	//错误码
	err?:number;

	//装备背包大小上限
	size?:number;

	//客户端消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class UseProp_Bag_C2S implements IC2S {
	//道具code
	code?:number;

	//道具数量
	num?:number;

	//选择类宝箱，需要传选择的id
	id?:number;

	//透传参数
	ext?:string;

	// 道具玩家等级
	playerLevel?:number;
}

export class UsePropR_Bag_S2C implements IS2C {
	//错误码
	err?:number;

	//客户端奖励
	clientReward?:SClientReward_GameDef_S2C;

	//客户端消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class Compound_Bag_C2S implements IC2S {
	//道具code
	code?:number;

	//合成多少个目标道具
	num?:number;
}

export class CompoundR_Bag_S2C implements IS2C {
	//错误码
	err?:number;

	//客户端奖励
	clientReward?:SClientReward_GameDef_S2C;

	//客户端消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class SellProp_Bag_C2S implements IC2S {
	//optional int64 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class SellPropR_Bag_S2C implements IS2C {
	//错误码
	err?:number;

	//客户端奖励
	clientReward?:SClientReward_GameDef_S2C;

	//客户端消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class ItemLevelInfo_Bag_S2C implements IS2C {
	//    optional int32 num = 1;
	num?:number;

	//    optional int32 playerLevel = 2;
	playerLevel?:number;
}

export class GetRechargeBoxInfo_Bag_C2S implements IC2S {
}

export class GetRechargeBoxInfoR_Bag_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated Item items = 2;
	items:List<Item_Bag_S2C>;
}

export class ModifyBagP_Bag_S2C implements IS2C {
	//    optional gameDef.SClientCost clientCost = 1;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class UseRechargeBox_Bag_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;

	//    optional uint32 num = 2;
	num?:number;

	//    optional uint64 dt = 3;
	dt?:number;
}

export class UseRechargeBoxR_Bag_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetTimeItemList_Bag_C2S implements IC2S {
}

export class GetTimeItemListR_Bag_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.TimeItem itemList = 2;
	itemList:List<TimeItem_GameDef_S2C>;
}

export class BagFullInfoP_Bag_S2C implements IS2C {
	// 可能存在多个错误码
	codeList:List<number>;
}

export class UsePropBySort_Bag_C2S implements IC2S {
	//道具code
	code?:number;

	//道具数量
	num?:number;

	//选择类宝箱，需要传选择的id
	id?:number;

	//透传参数
	ext?:string;

	// 道具玩家等级
	playerLevel?:number;
}

export class UsePropBySortR_Bag_S2C implements IS2C {
	//@receiveErr = True

	//错误码
	err?:number;

	//客户端奖励
	clientReward?:SClientReward_GameDef_S2C;

	//客户端消耗
	clientCost?:SClientCost_GameDef_S2C;

	// 奖励显示
	rewardShow:List<SReward_GameDef_S2C>;
}

export class SyncItemMoneyP_Bag_S2C implements IS2C {
	//    optional gameDef.PlayerMoney playerMoney = 1;    
	playerMoney?:PlayerMoney_GameDef_S2C;

	//道具列表
	items:List<Item_Bag_S2C>;
}