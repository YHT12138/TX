import { List } from "../../../extension/basecore/List";
import { RouteBattleRecord_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";

export class GuildWarFightDetailViewVo {
	// 每一路的战报
	public records: List<RouteBattleRecord_GuildWar_S2C>;
	// 左方公会
	public leftGuildId: number;
	// 右方公会
	public rightGuildId: number;
	// 是否需要自己计算
	public isNeedCal: boolean;
	// 是否需要自己计算
	public isShowLeftNum: boolean;
	// 左方待战人数
	public leftNums_l: List<number>;
	// 右方待战人数
	public leftNums_r: List<number>;
	// 当前轮次
	public round: number;
}
