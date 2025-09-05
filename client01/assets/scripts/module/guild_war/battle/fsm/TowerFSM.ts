import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { TowerEntity } from "../base/TowerEntity";
import { IEntityState } from "./IEntityState";
import { TowerEndState } from "./TowerEndState";
import { TowerOverState } from "./TowerOverState";
import { TowerWaitingState } from "./TowerWaitingState";

export class TowerFSM {
	// 状态缓存库
	private _stateStore: Dictionary<GuildWarBattleStatus, IEntityState> = new Dictionary<GuildWarBattleStatus, IEntityState>();
	// 当前状态对象
	private _curState: IEntityState = null;

	constructor() {
		this.init();
	}

	public init(): void {
		this._stateStore.add(GuildWarBattleStatus.Waiting, new TowerWaitingState());
		this._stateStore.add(GuildWarBattleStatus.Start, new TowerWaitingState());
		this._stateStore.add(GuildWarBattleStatus.Fighting, new TowerWaitingState());
		this._stateStore.add(GuildWarBattleStatus.FightEnd, new TowerEndState());
		this._stateStore.add(GuildWarBattleStatus.Over, new TowerOverState());
	}

	/**
	 * 设置当前状态
	 * @param status
	 * @param entity
	 */
	public setState(status: GuildWarBattleStatus, entity: TowerEntity): void {
		if (this._curState) {
			this._curState.exit();
			this._curState = null;
		}

		let state = this._stateStore.getValue(status);
		if (!state) {
			LogMgr.logError("未找到状态=" + status + "对象");
			return;
		}

		state.enter(entity);

		this._curState = state;
	}

	/**
	 * 当前状态
	 */
	public get curState() {
		return this._curState;
	}

	/**
	 * 销毁
	 */
	public dispose() {
		while (this._stateStore.length > 0) {
			this._stateStore.getValueByIndex(this._stateStore.length - 1).dispose();
		}

		this._curState = null;
	}
}
