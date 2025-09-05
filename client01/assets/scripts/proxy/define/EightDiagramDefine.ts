// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SPosition_EightDiagram_S2C, SBuff_EightDiagram_S2C, SGrid_EightDiagram_S2C, SItem_EightDiagram_S2C, SChapterInfo_EightDiagram_S2C, SEightDiagramInfo_EightDiagram_S2C, SBattleRes_EightDiagram_S2C } from "../proto/EightDiagramProto";
import { SReward_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class EightDiagramDefine {
	
	public static SPosition_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"x", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"y", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static SGrid_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"eventCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"additionInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"buffs", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBuff_EightDiagram_S2C});
		dic.add(7, {n:"activityType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SBuff_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"effect", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SBattleRes_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"damage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"source", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(3, {n:"target", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(4, {n:"buffType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"isMiss", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static SItem_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static SChapterInfo_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"flipeds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SGrid_EightDiagram_S2C});
		dic.add(3, {n:"items", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SItem_EightDiagram_S2C});
		dic.add(4, {n:"atk", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"buffs", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBuff_EightDiagram_S2C});
		dic.add(7, {n:"isClear", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(8, {n:"chapterCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"markeds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SGrid_EightDiagram_S2C});
		return dic;
	}
	
	public static SEightDiagramInfo_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapterInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SChapterInfo_EightDiagram_S2C});
		dic.add(2, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"lGetDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"rewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static GetEightDiagramInfo_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetEightDiagramInfoR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		return dic;
	}
	
	public static Flip_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FlipR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"seqRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_EightDiagram_S2C});
		dic.add(4, {n:"items", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SItem_EightDiagram_S2C});
		return dic;
	}
	
	public static Restart_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RestartR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		return dic;
	}
	
	public static EnterR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		return dic;
	}
	
	public static UseProp_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"target", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(3, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static UsePropR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"seqRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_EightDiagram_S2C});
		dic.add(4, {n:"items", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SItem_EightDiagram_S2C});
		return dic;
	}
	
	public static Interact_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPosition_EightDiagram_S2C});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"ext", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static InteractR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"seqRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_EightDiagram_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(5, {n:"items", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SItem_EightDiagram_S2C});
		return dic;
	}
	
	public static InteractAllBoxR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"seqRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_EightDiagram_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(5, {n:"items", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SItem_EightDiagram_S2C});
		return dic;
	}
	
	public static GetHangUpRewardsR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static HangUpRewardsP_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"lGetDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"rewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static GiveUp_EightDiagram_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GiveUpR_EightDiagram_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SEightDiagramInfo_EightDiagram_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}

}