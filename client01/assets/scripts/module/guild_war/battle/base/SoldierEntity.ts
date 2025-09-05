import { List } from "../../../../extension/basecore/List";
import { MODEL_QUALITY } from "../../../../extension/game/GameSpine";
import { RoleSpine } from "../../../../extension/game/RoleSpine";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { GuildWarBattleStatus } from "../../types/GuildWarType";
import { SoldierEntityVo } from "../../vos/SoldierEntityVo";
import { SoldierFSM } from "../fsm/SoldierFSM";
import { GuildWarBattleMgr } from "../GuildWarBattleMgr";
import { BaseGuildWarEntity } from "./BaseGuildWarEntity";


export class SoldierEntity extends BaseGuildWarEntity<SoldierEntityVo> {
	private readonly MoveSpeed: number = 140;
	private readonly FlyTime = 0.8;
	private readonly RotateSpeed = 100;

	// 模型
	private _soldierModel: RoleSpine;
	// 下一个移动目标
	private _next: cc.Vec3 = null;
	// 状态管理器
	private _fsm: SoldierFSM = null;
	// 移动完成后回调
	private _moveDone: () => void = null;

	public init(parent: cc.Node, vo: SoldierEntityVo, mgr: GuildWarBattleMgr): void {
		this._root = mgr.createNode(vo.name);
		this._root.scale = 0.18;

		if (vo.isFlipX) {
			this._root.scaleX = -Math.abs(this._root.scaleX);
		} else {
			this._root.scaleX = Math.abs(this._root.scaleX);
		}

		this._soldierModel = this._root.addComponent(RoleSpine);
		this._soldierModel.qualityLevel = MODEL_QUALITY.LOW;
		this._soldierModel.source = vo.modelRes;
		this._soldierModel.setLoadCompletedHandle(this._onModelLoadCompleteHandler.bind(this));

		super.init(parent, vo, mgr);
	}

	private _onModelLoadCompleteHandler() {
		this._soldierModel.setLoadCompletedHandle(null);
		// 初始化状态
		this._fsm = new SoldierFSM();
		this._fsm.setState(this.vo.status, this);
	}

	/**
	 * 播放动作
	 * @param action
	 * @param isLoop
	 * @param reset
	 * @param callback
	 * @returns
	 */
	public playAction(action: string, isLoop: boolean, reset: boolean, callback: () => void = null) {
		if (!this._soldierModel) {
			return;
		}

		this._soldierModel.play(action, isLoop, reset);
		callback && this._soldierModel.setCompleteListener(() => {
			this._soldierModel.setCompleteListener(null);
			callback && callback();
		});
	}

	// 移动轨迹
	private _movingList: List<cc.Vec3> = null;

	/**
	 * 移动
	 * @param movingList
	 * @returns
	 */
	public moveTo(movingList: List<cc.Vec3>, moveDone: () => void = null) {
		this._movingList = movingList;
		if (!this._movingList || this._movingList.length == 0) {
			return;
		}

		this._moveDone = moveDone;
		this._next = this._movingList.shift();
		UpdateMgr.Ins.addLateUpdateHandler(this);
	}

	protected _twList: List<cc.Tween> = new List<cc.Tween>();

	public flyTo(targte: cc.Vec3, flyDone: () => void) {
		let twL = cc
			.tween(this._root)
			.to(
				this.FlyTime,
				{ x: targte.x, y: targte.y },
				{
					progress: (start, end, current, ratio) => {
						this._root.angle += this.RotateSpeed * ratio;
						return start + (end - start) * ratio;
					},
				}
			)
			.call(() => {
				this._twList.remove(twL);
				flyDone && flyDone();
			})
			.start();

		this._twList.add(twL);
	}

	/**
	 * 停止移动
	 */
	public stopMove() {
		UpdateMgr.Ins.removeLateUpdateHandler(this);
		this._movingList = null;

		let moveDone = this._moveDone;
		this._moveDone = null;
		moveDone && moveDone();
	}

	onLateUpdate(deltaTime: number): void {
		let distance = this.MoveSpeed * deltaTime;

		if (cc.Vec2.distance(this._root.position, this._next) <= distance) {
			this._root.setPosition(this._next);
			this.vo.x = this._root.position.x;
			this.vo.y = this._root.position.y;
			this._next = null;

			if (this._movingList.length == 0) {
				this.stopMove();
				return;
			} else {
				this._next = this._movingList.shift();
			}
		}

		let dir = this._next.sub(cc.v3(this.vo.x, this.vo.y)).normalize();
		this._root.setPosition(this._root.position.addSelf(dir.mul(distance)));
		this.vo.x = this._root.position.x;
		this.vo.y = this._root.position.y;
	}

	/**
	 * 设置状态
	 * @param status
	 */
	public setState(status: GuildWarBattleStatus): void {
		if (this.vo.status == status) {
			return;
		}

		this.vo.status = status;
		this._fsm.setState(status, this);
	}

	/**
	 * 销毁实体
	 */
	public dispose(): void {
		this._moveDone = null;
		this._next = null;
		this._fsm.dispose();
		this.stopMove();

		super.dispose();
	}
}
