import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GuildBaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class GuildWarResultViewVo {
	myGuild: GuildBaseInfo_GameDef_S2C;
	enemyGuild: GuildBaseInfo_GameDef_S2C;
	result: EBattleResult_Battle_Enum;
	breakRouteNum: number;
	score: number[];
	round: number;
}
