import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { SoldierEntity } from "../base/SoldierEntity";
import { BaseSoldierState } from "./BaseSoldierState";

export class SoldierOverState extends BaseSoldierState {
	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: SoldierEntity): void {
		this._entity = entity;
		let vo = entity.vo;
		if (vo.isWin) {
			let pos: cc.Vec3[] = BaseSoldierState.SoldierPos[vo.route][vo.team];
			vo.x = pos[3].x;
			vo.y = pos[3].y;
		} else {
			let pos = BaseSoldierState.FlyTargetPos[vo.team];
			vo.x = pos.x;
			vo.y = pos.y;
		}
		this._entity.updatePosition();
		this._entity.playAction(ROLE_ACTION.DJ, true, true);

		this.isComplete = true;
	}

	/**
	 * 退出该状态时
	 */
	public exit(): void { }

	/**
	 * 获取状态枚举
	 * @returns
	 */
	public getStateEnum(): GuildWarBattleStatus {
		return GuildWarBattleStatus.Over;
	}
}
