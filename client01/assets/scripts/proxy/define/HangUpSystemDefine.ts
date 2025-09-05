// 此代码自动生成,不要手动修改.
import { SReward_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { AdTurretInfo_HangUpSystem_S2C, TurretInfo_HangUpSystem_S2C, ChallengeInfo_HangUpSystem_S2C, HangUpInfo_HangUpSystem_S2C } from "../proto/HangUpSystemProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class HangUpSystemDefine {
	
	public static HangUpInfo_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"hangUpRewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(2, {n:"hangUpLGDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"hangUpLimit", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"hangUpInviteList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(5, {n:"hangUpADDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"hangUpADTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"adTurretInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AdTurretInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static ChallengeInfo_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(3, {n:"turretList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TurretInfo_HangUpSystem_S2C});
		dic.add(4, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"record", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHangUpSystemInfoR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_HangUpSystem_S2C});
		dic.add(3, {n:"hangUpInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HangUpInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static GetHangUpInfoR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"hangUpInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HangUpInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static GetHangUpRewardsR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"hangUpInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HangUpInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static DealBattleResult_HangUpSystem_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"livesList", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		dic.add(3, {n:"clickNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static DealBattleResultR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_HangUpSystem_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static HangUpRewardP_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"hangUpRewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static ChallengeR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static TurretInfo_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static UseTurret_HangUpSystem_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static UseTurretR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"turret", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TurretInfo_HangUpSystem_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetAchievementRewards_HangUpSystem_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetAchievementRewardsR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_HangUpSystem_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static DealOfflineHangUpR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"interval", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PushHangUpInfoP_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HangUpInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static ClickWeChatHangUpLink_HangUpSystem_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ClickWeChatHangUpLinkR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetADHangUpRewardsR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"hangUpInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HangUpInfo_HangUpSystem_S2C});
		return dic;
	}
	
	public static RequestStartTurretR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static RequestStopTurretR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"duration", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static AdTurretInfo_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(5, {n:"lAdTurretDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"adTurretTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetAdTurretRewardR_HangUpSystem_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"adTurretInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AdTurretInfo_HangUpSystem_S2C});
		dic.add(3, {n:"turret", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TurretInfo_HangUpSystem_S2C});
		return dic;
	}

}