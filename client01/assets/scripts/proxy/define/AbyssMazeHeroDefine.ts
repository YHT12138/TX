// 此代码自动生成,不要手动修改.
import { Hero_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C, VehicleInfo_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C } from "../proto/AbyssMazeHeroProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class AbyssMazeHeroDefine {
	
	public static AbyssMazeHeroInfo_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(2, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(3, {n:"runeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Rune_GameDef_S2C});
		dic.add(4, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(5, {n:"isAlive", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(6, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(7, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		dic.add(8, {n:"bloodvolume", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(9, {n:"resurrectionnum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"vehicleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:VehicleInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}
	
	public static PutHeroOn_AbyssMazeHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutHeroOnR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}
	
	public static PutHeroDown_AbyssMazeHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PutHeroDownR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}
	
	public static ChangeFormation_AbyssMazeHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"formation", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.string});
		return dic;
	}
	
	public static ChangeFormationR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}
	
	public static Resurrection_AbyssMazeHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ResurrectionR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static ClearHeroListR_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}
	
	public static AbyssMazeHeroListP_AbyssMazeHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbyssMazeHeroInfo_AbyssMazeHero_S2C});
		return dic;
	}

}