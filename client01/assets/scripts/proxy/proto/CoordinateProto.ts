// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, Team_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SCoordinate_Coordinate_S2C implements IS2C {
	//optional int32 x = 1;
	x?:number;

	//optional int32 y = 2;
	y?:number;

	//optional int32 z = 3;
	z?:number;
}

export class SCoordianteBase_Coordinate_S2C implements IS2C {
	//optional SCoordinate coordinate          = 1;
	coordinate?:SCoordinate_Coordinate_S2C;

	// 组队副本单人闯关时使用该字段
	playerBaseInfo?:BaseInfo_GameDef_S2C;

	//optional gameDef.Team team               = 3;
	team?:Team_GameDef_S2C;

	// 推荐使用，客户端本地缓存玩家基础信息
	playerId?:number;
}

export class GetCoordinateInfo_Coordinate_C2S implements IC2S {
	// enum.MODULE
	type?:number;
}

export class GetCoordinateInfoR_Coordinate_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated SCoordianteBase infos = 2;
	infos:List<SCoordianteBase_Coordinate_S2C>;
}

export class SyncCoordinateInfo_Coordinate_C2S implements IC2S {
	// enum.MODULE
	type?:number;

	//optional SCoordinate coordinate = 2;
	coordinate?:SCoordinate_Coordinate_S2C;
}

export class SyncCoordinateInfoR_Coordinate_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class CoordinateInfoP_Coordinate_S2C implements IS2C {
	//repeated SCoordianteBase infos = 1;
	infos:List<SCoordianteBase_Coordinate_S2C>;

	// enum.MODULE
	type?:number;
}

export class GetRandomPlayers_Coordinate_C2S implements IC2S {
	// enum.MODULE
	moduleId?:number;

	// 场景id
	id?:number;
}

export class GetRandomPlayersR_Coordinate_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated uint64 playerIds = 2;
	playerIds:List<number>;

	// 需要的总人数
	totalNum?:number;
}