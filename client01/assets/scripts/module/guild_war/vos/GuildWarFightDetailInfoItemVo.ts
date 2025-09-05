import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleRecord_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";

export class GuildWarFightDetailInfoItemVo {
	info: BattleRecord_GuildWar_S2C;
	challengerBaseInfo: BaseInfo_GameDef_S2C;
	beChallengerBaseInfo: BaseInfo_GameDef_S2C;
}
