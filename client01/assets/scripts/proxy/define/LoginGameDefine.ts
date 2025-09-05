// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { CacheInfo_LoginGame_S2C, CommonRequestInfo_LoginGame_S2C, GetGuideInfoR_LoginGame_S2C } from "../proto/LoginGameProto";
import { GetPlayerItemR_Bag_S2C } from "../proto/BagProto";
import { GetPlayerInfoR_PlayerInfo_S2C } from "../proto/PlayerInfoProto";
import { GetUserGashaponInfosR_Gashapon_S2C } from "../proto/GashaponProto";
import { GetSummonerInfoR_Summoner_S2C } from "../proto/SummonerProto";
import { GetSecondAchievementTaskR_Task_S2C, GetTaskModuleInfoR_Task_S2C } from "../proto/TaskProto";
import { GetHangUpSystemInfoR_HangUpSystem_S2C, DealOfflineHangUpR_HangUpSystem_S2C } from "../proto/HangUpSystemProto";
import { GetHeroInfoR_Hero_S2C, GetHeroCommonInfoR_Hero_S2C } from "../proto/HeroProto";
import { GetEquipInfoR_Equip_S2C } from "../proto/EquipProto";
import { GetFriendListR_Friend_S2C, GetRequestListR_Friend_S2C, GetRecommendListR_Friend_S2C, GetFriendGoodsInfoR_Friend_S2C, GetFriendPetCanInfoR_Friend_S2C } from "../proto/FriendProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class LoginGameDefine {
	
	public static LoginGame_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"username", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"sessionkey", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"deviceId", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"codeVersion", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static LoginGameR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"sysDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"timeZone", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"serverOpenDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"offlineTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(7, {n:"isCreated", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(8, {n:"singleSign", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(9, {n:"initRoleCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"zoneId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"codeVersion", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(12, {n:"configVersion", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(13, {n:"rechargeSwitch", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetGuideInfoR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"guide", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"guideFlag", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"localStorage", ft:PFType.Map, wt:PWType.Auto, bt:PBType.string, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:CacheInfo_LoginGame_S2C});
		return dic;
	}
	
	public static SetGuideInfo_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"guide", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SetGuideInfoR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static Ping_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"liveState", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PingR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"sysDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetServerInfoR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"sysDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"timeZone", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"serverOpenDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(8, {n:"singleSign", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static SelectInitRole_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"initRoleCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SelectInitRoleR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RechargeSwitchP_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rechargeSwitch", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetLoginGameCommonInfo_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"requestList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRequestInfo_LoginGame_S2C});
		return dic;
	}
	
	public static GetLoginGameCommonInfoR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerItem", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetPlayerItemR_Bag_S2C});
		dic.add(3, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetPlayerInfoR_PlayerInfo_S2C});
		dic.add(4, {n:"userGashaponInfos", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetUserGashaponInfosR_Gashapon_S2C});
		dic.add(5, {n:"summonerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetSummonerInfoR_Summoner_S2C});
		dic.add(6, {n:"secondAchievementTask", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetSecondAchievementTaskR_Task_S2C});
		dic.add(7, {n:"hangUpSystemInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetHangUpSystemInfoR_HangUpSystem_S2C});
		dic.add(8, {n:"heroInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetHeroInfoR_Hero_S2C});
		dic.add(9, {n:"heroCommonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetHeroCommonInfoR_Hero_S2C});
		dic.add(10, {n:"equipInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetEquipInfoR_Equip_S2C});
		dic.add(11, {n:"guideInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetGuideInfoR_LoginGame_S2C});
		dic.add(12, {n:"offlineHangUp", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DealOfflineHangUpR_HangUpSystem_S2C});
		dic.add(13, {n:"friendList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetFriendListR_Friend_S2C});
		dic.add(14, {n:"requestList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetRequestListR_Friend_S2C});
		dic.add(15, {n:"recommendList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetRecommendListR_Friend_S2C});
		dic.add(16, {n:"friendGoodsInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetFriendGoodsInfoR_Friend_S2C});
		dic.add(17, {n:"friendPetCanInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetFriendPetCanInfoR_Friend_S2C});
		dic.add(18, {n:"taskInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GetTaskModuleInfoR_Task_S2C});
		return dic;
	}
	
	public static CommonRequestInfo_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"module", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"oper", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static CacheInfo_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"value", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static SetLocalStorage_LoginGame_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"key", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CacheInfo_LoginGame_S2C});
		return dic;
	}
	
	public static SetLocalStorageR_LoginGame_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}

}