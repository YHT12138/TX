import { List } from "../../../../extension/basecore/List";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { SoldierEntity } from "../base/SoldierEntity";
import { IGuildWarBattleEndExpress } from "./IGuildWarBattleEndExpress";

export abstract class BaseGuildWarBattleEndExpress extends BaseLog implements IGuildWarBattleEndExpress {
	protected _posList: List<cc.Vec3> = null;
	protected _entity: SoldierEntity = null;
	protected _playComplete: () => void;

	public init(entity: SoldierEntity, posList: List<cc.Vec3>, playComplete: () => void = null): void {
		this._entity = entity;
		this._posList = posList;
		this._playComplete = playComplete;
	}

	public abstract play(): void;
}
