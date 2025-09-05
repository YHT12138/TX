import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { BaseGuildWarEntityVo } from "../../vos/BaseGuildWarEntityVo";
import { BaseGuildWarEntity } from "../base/BaseGuildWarEntity";

export interface IEntityState {
	/**
	 * 进入状态
	 * @param entity
	 */
	enter(entity: BaseGuildWarEntity<BaseGuildWarEntityVo>): void;

	/**
	 * 退出状态
	 */
	exit(): void;

	/**
	 * 获取当前状态枚举
	 */
	getStateEnum(): GuildWarBattleStatus;

	/**
	 * 销毁
	 */
	dispose(): void;
}
