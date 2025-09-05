import { List } from "../../../../extension/basecore/List";
import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { GuildWarBattleStatus, GuildWarStartViewShowTime, RouteMap2Name } from "../../types/GuildWarType";
import { SoldierEntity } from "../base/SoldierEntity";
import { BaseSoldierState } from "./BaseSoldierState";

export class SoldierStartState extends BaseSoldierState {
	private _delayTimer = 0;

	/**
	 * 进入该状态时
	 * @param entity
	 */
	public enter(entity: SoldierEntity): void {
		this._entity = entity;
		this._entity.playAction(ROLE_ACTION.PB, true, true);

		this._delayTimer = TimeMgr.Ins.callLater(GuildWarStartViewShowTime, this._onDelayHandler.bind(this), this);
	}

	private _onDelayHandler() {
		this._delayTimer = 0;

		// 移动实体
		let vo = this._entity.vo;
		let pos: cc.Vec3[] = BaseSoldierState.SoldierPos[vo.route][vo.team];

		let movingList = new List<cc.Vec3>();
		movingList.add(pos[0]).add(pos[1]);

		this._entity.vo.x = movingList.get(0).x;
		this._entity.vo.y = movingList.get(0).y;
		this._entity.updatePosition();

		let self = this;
		this._entity.moveTo(movingList, () => {
			self.isComplete = true;

			vo.x = pos[1].x;
			vo.y = pos[1].y;

			// 更新状态标志
			this._entity.setState(GuildWarBattleStatus.Fighting);
		});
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
		return GuildWarBattleStatus.Start;
	}

	public dispose(): void {
		if (this._delayTimer != 0) {
			TimeMgr.Ins.remove(this._delayTimer);
			this._delayTimer = 0;
		}
		super.dispose();
	}
}
