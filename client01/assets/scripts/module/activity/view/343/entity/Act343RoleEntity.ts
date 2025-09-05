import { List } from "../../../../../extension/basecore/List";
import { RoleSpine, ROLE_ACTION } from "../../../../../extension/game/RoleSpine";
import { ILateUpdate } from "../../../../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../../../../extension/update/UpdateMgr";
import { Act343RoleEntityVo } from "../vo/Act343RoleEntityVo";
import { BaseAct343Entity } from "./BaseAct343Entity";

export class Act343RoleEntity extends BaseAct343Entity<Act343RoleEntityVo> implements ILateUpdate {
	// 移动速度
	public static readonly MoveSpeed: number = 400;
	// 主角
	private _role: RoleSpine = undefined;
	// 行走路径
	private _path: List<cc.Vec2> = new List<cc.Vec2>();
	// 移动速度
	private _moveSpeed: number = Act343RoleEntity.MoveSpeed;
	// 下一个目标位置
	private _next: cc.Vec2 = null;
	// 移动结束回调
	private _moveDoneHandler: () => void;

	public init(vo: Act343RoleEntityVo, entity: cc.Node, parent: cc.Node): void {
		super.init(vo, entity, parent);

		this._role = entity.getChildByName("role").getComponent(RoleSpine);
		this._role.source = this.vo.resPath;

		this._role.node.scaleX = this.vo.isFlip ? -Math.abs(this._role.node.scaleX) : Math.abs(this._role.node.scaleX);
	}

	onLateUpdate(deltaTime: number): void {
		if (!this._next && this._path.length == 0) {
			this.stopMove();
			return;
		}

		if (!this._next) {
			this._next = this._path.shift();
		}

		if (!this._next) {
			this.stopMove();
			return;
		}

		let distance = this._moveSpeed * deltaTime;
		if (cc.Vec2.distance(cc.v2(this.root.position), this._next) < distance) {
			if (this._path.length == 0) {
				this.root.setPosition(this._next);
				this.stopMove();
			} else {
				this._next = null;
				this.onLateUpdate(deltaTime);
			}
			return;
		}

		if (this.root.x > this._next.x) {
			this.vo.isFlip = true;
			this._role.node.scaleX = -Math.abs(this._role.node.scaleX);
		} else if (this.root.x < this._next.x) {
			this.vo.isFlip = false;
			this._role.node.scaleX = Math.abs(this._role.node.scaleX);
		}

		// 移动
		let vector = cc.v3(this._next.x, this._next.y);
		let dir = vector.subtract(this.root.position).normalize();
		dir = dir.mul(distance);
		this.root.setPosition(dir.addSelf(this.root.position));
	}

	/**
	 * 移动
	 * @param path
	 */
	public moveTo(path: List<cc.Vec2>, speed: number = Act343RoleEntity.MoveSpeed) {
		this._path = path;
		this._moveSpeed = speed;
		this._next = null;
		this._role.play(ROLE_ACTION.PB, true, true);
		UpdateMgr.Ins.addLateUpdateHandler(this);
	}

	public stopMove() {
		this._role.play(ROLE_ACTION.DJ, true, true);
		UpdateMgr.Ins.removeLateUpdateHandler(this);

		let moveDoneCb = this._moveDoneHandler;
		if (moveDoneCb) {
			moveDoneCb();
		}
	}

	public destroy(): void {
		super.destroy();
	}

	/**
	 * 注册移动结束回调事件
	 */
	public set moveDoneHandler(moveDoneHandler: () => void) {
		this._moveDoneHandler = moveDoneHandler;
	}

	public set resPath(resPath: string) {
		if (!this._role) {
			return;
		}
		this._role.source = resPath;
	}
}
