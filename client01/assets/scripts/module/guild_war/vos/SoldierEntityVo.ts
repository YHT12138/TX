import { GuildWarEntityWithdrawType } from "../types/GuildWarType";
import { BaseGuildWarEntityVo } from "./BaseGuildWarEntityVo";

export class SoldierEntityVo extends BaseGuildWarEntityVo {
	// 模型路径
	public modelRes: string = "";
	//是否反转
	public isFlipX: boolean = false;
	// 路线(1代表上路;2代表中路;3代表下路)
	public route: number = 0;
	// 战斗结算退场方式
	public withdraw: GuildWarEntityWithdrawType = -1;
}
