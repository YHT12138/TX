import { GuildTowerType } from "../types/GuildWarType";
import { BaseGuildWarEntityVo } from "./BaseGuildWarEntityVo";

export class TowerEntityVo extends BaseGuildWarEntityVo {
	// 特效偏移值
	effOffsetY: number = 0;
	// 防御塔类型
	towerType: GuildTowerType = GuildTowerType.Normal;
}
