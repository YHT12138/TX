import { FlyTargetPosType, GuildWarBattleStatus, SoldierPosType } from "../../types/GuildWarType";
import { SoldierEntity } from "../base/SoldierEntity";
import { IEntityState } from "./IEntityState";

export abstract class BaseSoldierState implements IEntityState {
	// 状态是否执行结束
	public isComplete: boolean = false;
	// 小兵实体对象
	protected _entity: SoldierEntity = undefined;
	// 位置  [开始位置、战斗位置、战斗位置、开始位置]
	protected static readonly SoldierPos: SoldierPosType = {
		[1]:{// 路线
			// 左
			[0]: [cc.v3(-272, -120), cc.v3(-280, 240), cc.v3(-170, 255), cc.v3(109, 246)],
			// 右
			[1]: [cc.v3(109, 246), cc.v3(-170, 255), cc.v3(-280, 240), cc.v3(-272, -120)],
		},
		[2]:{
			[0]: [cc.v3(-206, -169), cc.v3(-50, -35), cc.v3(35, 15), cc.v3(161, 158)],
			[1]: [cc.v3(161, 158), cc.v3(35, 15), cc.v3(-50, -35), cc.v3(-206, -169)],
		},
		[3]:{
			[0]: [cc.v3(-161, -263), cc.v3(230, -275), cc.v3(290, -255), cc.v3(289, 113)],
			[1]: [cc.v3(289, 113), cc.v3(290, -255), cc.v3(230, -275), cc.v3(-161, -263)],
		},
	};
	// 飞出去的位置
	protected static readonly FlyTargetPos: FlyTargetPosType = {
		[0]: cc.v3(-500, -450),
		[1]: cc.v3(500, 450),
	}

	/**
	 * 进入状态
	 * @param entity
	 */
	public abstract enter(entity: SoldierEntity): void;

	/**
	 * 退出状态
	 */
	public abstract exit(): void;

	/**
	 * 获取当前状态枚举w
	 */
	public abstract getStateEnum(): GuildWarBattleStatus;

	/**
	 * 销毁
	 */
	public dispose(): void {
		this._entity = null;
		this.isComplete = false;
	}
}
