import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { UIMgr } from "../../core/manager/UIMgr";
import { EventSubView } from "../../core/view/compoment/EventSubView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ActivityModule } from "../activity/ActivityModule";
import { TaskModule } from "./TaskModule";
import { TaskView } from "./TaskView";
import { TaskModuleEventType } from "./types/TaskModuleEventType";
import { TaskAchievePopInfoVo, TaskPopType } from "./Vos/TaskAchievePopInfoVo";

@RefClass
export class TaskPopMsgSubView extends EventSubView<TaskModuleEventType, TaskPopMsgSubView> implements IPoolInstance, ILateUpdate {

	private _title: cc.Label;
	private _desc: cc.Label;
	private progress_bar: commonProgressBar;

	private _info: TaskAchievePopInfoVo;

	private _toBotY: number = 0;
	private _toTopY: number = 0;
	private _toY: number = 0;

	public static readonly MoveStayTime: number = 3;
	private static readonly MoveSpeed: number = 700;


	public init(root: cc.Node) {
		super.init(root);

		this._title = this.ResBase.getComponent("title_lb", cc.Label);
		this._desc = this.ResBase.getComponent("desc_lb", cc.Label);
		this.progress_bar = this.ResBase.getComponent("progress_bar", commonProgressBar);

		this._root.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	private _nextPos: cc.Vec3;
	private _isFadeOut: boolean;
	private _isRecover: boolean;

	onLateUpdate(deltaTime: number): void {

		if (!this._nextPos) {
			this.stopMove();
			return;
		}

		let distance = TaskPopMsgSubView.MoveSpeed * deltaTime;
		if (cc.Vec3.distance(this._root.position, this._nextPos) < distance) {
			this._root.y = this._nextPos.y;
			// 移动结束
			this.stopMove();
			return;
		}

		let vector = cc.v3(this._nextPos.x, this._nextPos.y, this._nextPos.z);
		let dir = vector.subtract(this._root.position).normalize();
		dir = dir.mul(distance);
		this._root.setPosition(dir.addSelf(this._root.position));

		if (this._isFadeOut) {
			this._root.opacity = (Math.abs(this._nextPos.y - this._root.y) / this._root.height) * 255;
		} else {
			this._root.opacity = 255
		}
	}

	/**
	 * 更新显示
	 * @param info 
	 */
	updateInfo(info: TaskAchievePopInfoVo) {
		this._info = info;
		this._title.string = i18n(this._info.titleStr);
		this._desc.string = i18n(this._info.descStr);

		let bgSp = this._root.getComponent(GameSprite);
		let curValue = this._info.curValue;
		let maxValue = this._info.maxValue;
		if (curValue < maxValue) {
			bgSp.source = "task/ui/ui/common_img_wwcdbdi";
		} else {
			bgSp.source = "task/ui/ui/common_img_cjrwdi";
		}

		if (maxValue == 0) {
			this.progress_bar.node.active = false;
		} else {
			this.progress_bar.node.active = true;
			this.progress_bar.init(0, maxValue);
			// this.progress_bar.maxValue = maxValue;
			this.progress_bar.curValue = curValue;
		}
	}

	/**
	 * 移动
	 * @param fromY 起始位置
	 * @param toY 结束位置
	 * @param fadeOut 渐隐
	 * @param recover 停止时回收
	 */
	public move(fromY: number, toY: number, fadeOut: boolean = false, recover: boolean = false) {
		this._root.active = true;
		this._toY = toY;
		this._root.y = fromY;
		this._nextPos = cc.v3(0, toY);
		this._isFadeOut = fadeOut;
		this._isRecover = recover;
		UpdateMgr.Ins.addLateUpdateHandler(this);
	}

	/**
	  * 停止移动
	  */
	public stopMove() {
		UpdateMgr.Ins.removeLateUpdateHandler(this);

		if (this._isRecover) {
			this.dispatchEvent(TaskModuleEventType.TaskAchievePopComplete);
		}
		this._nextPos = null;
	}

	/**
	 *
	 * @returns 点击跳转到对应的界面
	 */
	private _onClick() {
		if (!this._info) {
			return;
		}

		switch (this._info.popType) {
			case TaskPopType.Activity: {
				UIMgr.Ins.closeByLayerType(UILayerType.View);
				ActivityModule.Ins.openViewByCode(this._info.jumpCode);
				break;
			}
			case TaskPopType.Task: {
				UIMgr.Ins.open(TaskView, UILayerType.View, {
					task_view: this._info.jumpCode,
				});
				break;
			}
		}
	}

	public get height(): number {
		return this._root.height;
	}

	public get info(): TaskAchievePopInfoVo {
		return this._info;
	}

	public get toBotY(): number {
		return this._toBotY;
	}

	public get toTopY(): number {
		return this._toTopY;
	}

	public get toY(): number {
		return this._toY;
	}

	public impl() {
	}

	public recover() {
		UpdateMgr.Ins.removeLateUpdateHandler(this);
		this.clearListeners();
		this._root.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
		PoolMgr.Ins.recover(this._info);
		this._info = null;
		this._toBotY = 0;
		this._toTopY = 0;
		this._root.opacity = 255;
		this._root.active = false;
		this._root.removeFromParent();

		this._toY = 0;
		this._isFadeOut = false;
		this._isRecover = false;
	}
}
