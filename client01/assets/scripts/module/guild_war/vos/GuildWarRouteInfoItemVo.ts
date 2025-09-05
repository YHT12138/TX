import { WarPlayerEntity_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";

export class GuildWarRouteInfoItemVo {
	// 从1开始
	index: number;
	// 路线
	routeIndex: number;
	// 实体
	entityInfo: WarPlayerEntity_GuildWar_S2C;
}
