// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { CanyonBuff_Canyon_S2C, CanyonLastestRewardInfo_Canyon_S2C, BuffPool_Canyon_S2C, StageInfo_Canyon_S2C, ChallengeInfo_Canyon_S2C, CanyonInfo_Canyon_S2C } from "../proto/CanyonProto";
import { SClientRewardPreview_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class CanyonDefine {
	
	public static CanyonBuff_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuffPool_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"buffList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanyonBuff_Canyon_S2C});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CanyonLastestRewardInfo_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		dic.add(2, {n:"specialRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		dic.add(3, {n:"stageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"extRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}
	
	public static StageInfo_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"cTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"hStageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"rewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		dic.add(5, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"hasMoppedUp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(7, {n:"specialRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		dic.add(8, {n:"totalRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		dic.add(9, {n:"purchaseNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"lastestRewardInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonLastestRewardInfo_Canyon_S2C});
		dic.add(11, {n:"isHeroFixed", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(12, {n:"curHighStageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(13, {n:"isNewRound", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(14, {n:"hasSweepBuffDealed", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(15, {n:"lastRoundStageId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(16, {n:"extRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}
	
	public static ChallengeInfo_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"poolList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BuffPool_Canyon_S2C});
		dic.add(2, {n:"buffList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanyonBuff_Canyon_S2C});
		return dic;
	}
	
	public static CanyonInfo_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"stageInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:StageInfo_Canyon_S2C});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_Canyon_S2C});
		return dic;
	}
	
	public static GetCanyonInfoR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static ChallengeR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static DealBattleResultR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static SweepR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static ChooseBuff_Canyon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChooseBuffR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static ReceiveRewards_Canyon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rewardType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReceiveRewardsR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static BuyCount_Canyon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyCountR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static PushStageInfoP_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"stageInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:StageInfo_Canyon_S2C});
		return dic;
	}
	
	public static PushBuffPoolP_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"buffPool", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanyonBuff_Canyon_S2C});
		return dic;
	}
	
	public static EnterInto_Canyon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"formation", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.string});
		return dic;
	}
	
	public static EnterIntoR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static CanyonInfoP_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static FixHeroR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static BuffModificationP_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"poolList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BuffPool_Canyon_S2C});
		dic.add(2, {n:"buffList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanyonBuff_Canyon_S2C});
		dic.add(3, {n:"buff", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonBuff_Canyon_S2C});
		return dic;
	}
	
	public static DealSweepBuffR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}
	
	public static ChooseBuffByOneKeyR_Canyon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canyonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanyonInfo_Canyon_S2C});
		return dic;
	}

}