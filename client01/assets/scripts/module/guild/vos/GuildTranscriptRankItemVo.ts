import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class GuildTranscriptRankItemVo {
	public baseInfo?: BaseInfo_GameDef_S2C;
	// 击杀血量
	public num?: number;
	// 排名
	public rank: number;
}
