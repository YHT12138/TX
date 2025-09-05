import { RouteBattleRecord_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";

export class GuildWarFightDetailResultItemVo {
	recordInfo: RouteBattleRecord_GuildWar_S2C;
	// 左方公会
	public leftGuildId: number;
	// 右方公会
	public rightGuildId: number;
}
