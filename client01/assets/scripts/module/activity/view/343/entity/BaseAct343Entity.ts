import { BaseAct343EntityVo } from "../vo/BaseAct343EntityVo";

export abstract class BaseAct343Entity<T extends BaseAct343EntityVo> {
	private _vo: T = null;
	private _root: cc.Node = null;
	private _entity: cc.Node = null;

	public init(vo: T, entity: cc.Node, parent: cc.Node) {
		if (entity.parent) {
			entity.removeFromParent();
		}

		this._entity = entity;
		this._vo = vo;

		if (!this._root) {
			this._root = new cc.Node();
			parent.addChild(this._root);
		}

		this._root.addChild(entity);
		this._root.x = vo.x;
		this._root.y = vo.y;
		this._root.zIndex = vo.zIndex;
	}

	public show() {}

	public hide() {}

	public destroy() {
		if (this._root) {
			this._root.destroy();
			this._root = null;
		}

		this._vo = null;
	}

	public get vo() {
		return this._vo;
	}

	public get root() {
		return this._root;
	}

	public get entity() {
		return this._entity;
	}
}
