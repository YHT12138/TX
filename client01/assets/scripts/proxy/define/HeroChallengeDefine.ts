// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SHeroPosition_HeroChallenge_S2C, SHeroChallengeInfo_HeroChallenge_S2C } from "../proto/HeroChallengeProto";
import { SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class HeroChallengeDefine {
	
	public static SHeroPosition_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"battlePos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SHeroChallengeInfo_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroPosition_HeroChallenge_S2C});
		dic.add(3, {n:"creeps", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(4, {n:"hCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"clear", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(6, {n:"waitSelect", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(7, {n:"buffs", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"waitCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHeroChallengeInfoR_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SHeroChallengeInfo_HeroChallenge_S2C});
		return dic;
	}
	
	public static HeroChangeFormation_HeroChallenge_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroPosition_HeroChallenge_S2C});
		return dic;
	}
	
	public static HeroChangeFormationR_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static Challenge_HeroChallenge_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroPosition_HeroChallenge_S2C});
		return dic;
	}
	
	public static ChallengeR_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SHeroChallengeInfo_HeroChallenge_S2C});
		return dic;
	}
	
	public static HeroChallengeInfoP_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SHeroChallengeInfo_HeroChallenge_S2C});
		return dic;
	}
	
	public static SweepR_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SHeroChallengeInfo_HeroChallenge_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static SelectBuff_HeroChallenge_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SelectBuffR_HeroChallenge_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SHeroChallengeInfo_HeroChallenge_S2C});
		return dic;
	}

}