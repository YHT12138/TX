import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { SoldierEntity } from "../base/SoldierEntity";
import { BaseSoldierState } from "./BaseSoldierState";

export class SoldierFightingState extends BaseSoldierState {
	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: SoldierEntity): void {
		this._entity = entity;
		let vo = this._entity.vo;
		let pos: cc.Vec3[] = BaseSoldierState.SoldierPos[vo.route][vo.team];
		vo.x = pos[1].x;
		vo.y = pos[1].y;
		this._entity.playAction(ROLE_ACTION.GJ, true, true);
		this._entity.updatePosition();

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
		return GuildWarBattleStatus.Fighting;
	}
}
