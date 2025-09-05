// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { TeamInfo_GameDef_S2C, Hero_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { HeroesPool_VoidDungeon_S2C, VoidDungeonInfo_VoidDungeon_S2C } from "../proto/VoidDungeonProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class VoidDungeonDefine {
	
	public static HeroesPool_VoidDungeon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"dungeonId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static VoidDungeonInfo_VoidDungeon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamInfoes", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:TeamInfo_GameDef_S2C});
		dic.add(2, {n:"dungeonRewardDt", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		dic.add(3, {n:"heroesPool", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:HeroesPool_VoidDungeon_S2C});
		return dic;
	}
	
	public static GetVoidDugeonInfoR_VoidDungeon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:VoidDungeonInfo_VoidDungeon_S2C});
		dic.add(3, {n:"heroes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		return dic;
	}
	
	public static PutOnHero_VoidDungeon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"putOnHeroes", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.string});
		return dic;
	}
	
	public static PutOnHeroR_VoidDungeon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_GameDef_S2C});
		return dic;
	}
	
	public static ChallengeDungeon_VoidDungeon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeDungeonR_VoidDungeon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"isWin", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(3, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"reward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(5, {n:"heroesPool", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HeroesPool_VoidDungeon_S2C});
		dic.add(6, {n:"dungeonRewardDt", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		return dic;
	}

}