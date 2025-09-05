// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { RechargeInfo_PlayerInfo_S2C, PlayerInfo_PlayerInfo_S2C, PlayerVip_PlayerInfo_S2C, PublicPlayerInfo_PlayerInfo_S2C, FishTankInfo_PlayerInfo_S2C, PublicPlayerDetailInfo_PlayerInfo_S2C, MasterInfo_PlayerInfo_S2C } from "../proto/PlayerInfoProto";
import { PlayerMoney_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, BaseInfo_GameDef_S2C, Hero_GameDef_S2C, ModuleBaseInfo_GameDef_S2C, Fish_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Rune_GameDef_S2C, Magical_GameDef_S2C, VehicleInfo_GameDef_S2C, SReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class PlayerInfoDefine {
	
	public static RechargeInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"record", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"totalMoney", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"monthTotal", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PlayerVip_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"vipLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"vipGiftGot", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"rechargeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:RechargeInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static GetPlayerMoneyR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerMoney", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerMoney_GameDef_S2C});
		return dic;
	}
	
	public static GetPlayerInfoR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerInfo_PlayerInfo_S2C});
		dic.add(3, {n:"playerMoney", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerMoney_GameDef_S2C});
		dic.add(4, {n:"playerVip", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerVip_PlayerInfo_S2C});
		return dic;
	}
	
	public static PlayerInfoP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerInfo_PlayerInfo_S2C});
		dic.add(2, {n:"source", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeAvatar_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeAvatarR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ChangeName_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeNameR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetMonthCardRewardR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static PublicPlayerInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		return dic;
	}
	
	public static GetPublicPlayer_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayerR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"publicPlayer", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static PushRechargeP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerVipInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerVip_PlayerInfo_S2C});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static PushPlayerVipP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerVipInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerVip_PlayerInfo_S2C});
		return dic;
	}
	
	public static PushErrorP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static PushRewardP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rewardSource", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetVipLevelGift_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"vipLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GetVipLevelGiftR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"playerVip", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerVip_PlayerInfo_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static PushBattleCapP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static redeemRewardP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static PlayerMoneyInfoP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moneyInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerMoney_GameDef_S2C});
		return dic;
	}
	
	public static GetBasePlayerInfo_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GetBasePlayerInfoR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static LevelUpRewardP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"oldLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static ChangeFrame_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ChangeFrameR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"frameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static FrameInfoP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"frame", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"frameList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetMultiTeamPublicPlayer_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"tPlayerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"entityIndex", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetMultiTeamPublicPlayerR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"publicPlayer", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static PlayerInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(4, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(6, {n:"createDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(7, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"frame", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(9, {n:"moduleBaseList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ModuleBaseInfo_GameDef_S2C});
		dic.add(10, {n:"roleSecLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"loginDays", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(12, {n:"bindPhoneNum", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(13, {n:"actConLoginDays", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetMultiBasePlayerInfos_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"isGuild", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetMultiBasePlayerInfosR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetFrameListR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"frame", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"frameList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetGPBasePlayerInfo_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"gamePlatform", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetGPBasePlayerInfoR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetGPPublicPlayer_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"gamePlatform", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetGPPublicPlayerR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"publicPlayer", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static FishTankInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		return dic;
	}
	
	public static PublicPlayerDetailInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(2, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(4, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(8, {n:"runeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Rune_GameDef_S2C});
		dic.add(9, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(10, {n:"fishTanks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishTankInfo_PlayerInfo_S2C});
		dic.add(11, {n:"vehicleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:VehicleInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetPublicPlayerDetailInfo_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RankInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"arenaRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"eliteArenaRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayerDetailInfoR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"detailInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerDetailInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static GetPublicPlayerMaster_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayerMasterR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"publicPlayer", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		dic.add(3, {n:"gives", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(4, {n:"identity", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayers_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayersR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"publicPlayers", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static MasterInfo_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"publicPlayer", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PublicPlayerInfo_PlayerInfo_S2C});
		dic.add(2, {n:"gives", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(3, {n:"identity", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetPublicPlayerMasters_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPublicPlayerMastersR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"masterInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MasterInfo_PlayerInfo_S2C});
		return dic;
	}
	
	public static GetBindPhoneCheckInfo_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"maxCheckRechargeDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBindPhoneCheckInfoR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"createRoleDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"continueRechargeDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"tRechargeMoney", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"tRechargeN", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"tOnlineTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"hHeroStar", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"tArenaChallengeN", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"hCanyonStageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"hAbyssMazeLayer", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"continueLoginDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SureBindPhoneSuccess_PlayerInfo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"createRoleDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"continueRechargeDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"tRechargeMoney", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"tRechargeN", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"tOnlineTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"hHeroStar", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"tArenaChallengeN", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"hCanyonStageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"hAbyssMazeLayer", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"bindPhoneNum", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(12, {n:"continueLoginDay", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SureBindPhoneSuccessR_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PushRechargeSuccessP_PlayerInfo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"orderId", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}

}