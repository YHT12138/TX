import { GuildWarBattleStatus } from "../types/GuildWarType";

export class BaseGuildWarEntityVo {
	x: number = 0;
	y: number = 0;
	name: string = "";
	// 阵队(0代表左方;1代表右方;)
	public team: number = -1;
	// 当前状态
	public status: GuildWarBattleStatus = -1;
	// 是否胜利
	isWin: boolean = false;
}
