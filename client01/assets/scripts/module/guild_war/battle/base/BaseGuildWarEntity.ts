import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { GuildWarBattleMgr } from "../GuildWarBattleMgr";
import { BaseGuildWarEntityVo } from "../../vos/BaseGuildWarEntityVo";
import { GuildWarBattleStatus } from "../../types/GuildWarType";

export abstract class BaseGuildWarEntity<T extends BaseGuildWarEntityVo> implements ILateUpdate {
	//根节点
	protected _root: cc.Node;
	// 数据对象
	private _vo: T = null;
	//

	public init(parent: cc.Node, vo: T, mgr: GuildWarBattleMgr) {
		this._vo = vo;

		if (!this._root) {
			this._root = mgr.createNode(vo.name);
		}

		if (!this._root.parent) {
			this._root.removeFromParent();
		}

		this._root.setPosition(this._vo.x, this._vo.y);

		parent.addChild(this._root);
	}

	/**
	 * 更新位置
	 * @returns
	 */
	public updatePosition() {
		if (!this._root) {
			return;
		}

		this._root.setPosition(this._vo.x, this._vo.y);
	}

	onLateUpdate(deltaTime: number): void {}

	/**
	 * 设置当前状态
	 * @param state
	 */
	public abstract setState(state: GuildWarBattleStatus): void;

	/**
	 * 销毁实体
	 */
	public dispose(): void {
		this._vo = null;
	}

	/**
	 * 数据对象
	 */
	public get vo() {
		return this._vo;
	}
}
