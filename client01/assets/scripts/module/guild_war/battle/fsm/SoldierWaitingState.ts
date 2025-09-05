import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { BaseGuildWarEntityVo } from "../../vos/BaseGuildWarEntityVo";
import { BaseGuildWarEntity } from "../base/BaseGuildWarEntity";
import { SoldierEntity } from "../base/SoldierEntity";
import { BaseSoldierState } from "./BaseSoldierState";

export class SoldierWaitingState extends BaseSoldierState {
	protected static readonly WaitingPos = cc.v2(9999, 9999);

	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: SoldierEntity): void {
		this._entity = entity;
		this._entity.vo.x = SoldierWaitingState.WaitingPos.x;
		this._entity.vo.y = SoldierWaitingState.WaitingPos.y;
		this._entity.updatePosition();
		this._entity.playAction(ROLE_ACTION.DJ, true, true);
		this.isComplete = true;
	}

	/**
	 * 退出该状态时
	 */
	public exit(): void {}

	/**
	 * 获取状态枚举
	 * @returns
	 */
	public getStateEnum(): GuildWarBattleStatus {
		return GuildWarBattleStatus.Waiting;
	}
}
