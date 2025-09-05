import { List } from "../../../../extension/basecore/List";
import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { GuildWarBattleStatus, GuildWarEntityWithdrawType, RouteMap2Name } from "../../types/GuildWarType";
import { SoldierEntityVo } from "../../vos/SoldierEntityVo";
import { SoldierEntity } from "../base/SoldierEntity";
import { GuildWarBattleEndExpressMgr } from "../battleEndExpress/GuildWarBattleEndExpressMgr";
import { BaseSoldierState } from "./BaseSoldierState";

export class SoldierFightEndState extends BaseSoldierState {
	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: SoldierEntity): void {
		this._entity = entity;
		this._entity.playAction(ROLE_ACTION.PB, true, true);

		let vo = entity.vo as SoldierEntityVo;
		let movingList = new List<cc.Vec3>();
		let playComplete = null;

		switch (vo.withdraw) {
			case GuildWarEntityWithdrawType.Advance: {
				// 移动实体
				let pos: cc.Vec3[] = BaseSoldierState.SoldierPos[vo.route][vo.team];
				movingList.add(pos[1]).add(pos[2]).add(pos[3]);

				let self = this;

				playComplete = () => {
					self.isComplete = true;
					// 切换状态
					self._entity.setState(GuildWarBattleStatus.Over);
				};

				this._entity.playAction(ROLE_ACTION.PB, true, true);

				break;
			}
			case GuildWarEntityWithdrawType.FlyAway: {
				let self = this;
				let pos = BaseSoldierState.FlyTargetPos[vo.team];
				movingList.add(pos);

				playComplete = () => {
					self.isComplete = true;
					// 切换状态
					self._entity.setState(GuildWarBattleStatus.Over);
				};

				this._entity.playAction(ROLE_ACTION.DJ, true, true);
				break;
			}
		}

		let endExporess = GuildWarBattleEndExpressMgr.Ins.getExpress(vo.withdraw);
		if (endExporess) {
			endExporess.init(this._entity, movingList, playComplete);
			endExporess.play();
		}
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
		return GuildWarBattleStatus.FightEnd;
	}
}
