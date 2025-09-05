import { List } from "../../../../extension/basecore/List";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { SoldierEntity } from "../base/SoldierEntity";

export interface IGuildWarBattleEndExpress extends BaseLog {
	/**
	 * 初始化战斗结算退场数据
	 * @param posList
	 * @param playComplete 执行完回调
	s */
	init(entity: SoldierEntity, posList: List<cc.Vec3>, playComplete: () => void): void;

	/**
	 * 执行退场操作
	 */
	play(): void;
}
