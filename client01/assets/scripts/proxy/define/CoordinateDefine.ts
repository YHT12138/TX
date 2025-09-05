// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SCoordinate_Coordinate_S2C, SCoordianteBase_Coordinate_S2C } from "../proto/CoordinateProto";
import { BaseInfo_GameDef_S2C, Team_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class CoordinateDefine {
	
	public static SCoordinate_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"x", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"y", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"z", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static SCoordianteBase_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"coordinate", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SCoordinate_Coordinate_S2C});
		dic.add(2, {n:"playerBaseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Team_GameDef_S2C});
		dic.add(4, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetCoordinateInfo_Coordinate_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetCoordinateInfoR_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SCoordianteBase_Coordinate_S2C});
		return dic;
	}
	
	public static SyncCoordinateInfo_Coordinate_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"coordinate", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SCoordinate_Coordinate_S2C});
		return dic;
	}
	
	public static SyncCoordinateInfoR_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static CoordinateInfoP_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SCoordianteBase_Coordinate_S2C});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetRandomPlayers_Coordinate_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetRandomPlayersR_Coordinate_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		dic.add(3, {n:"totalNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}

}