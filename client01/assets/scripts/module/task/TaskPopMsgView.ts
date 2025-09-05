import { UIMgr } from "../../core/manager/UIMgr";
import { BasePopView } from "../../core/popMessage/BasePopView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { EnumUtils } from "../../extension/utils/EnumUtils";
import { TaskModule } from "./TaskModule";
import { TaskPopMsgSubView } from "./TaskPopMsgSubView";
import { TaskModuleEventType } from "./types/TaskModuleEventType";
import { TaskAchievePopInfoVo, TaskPopType } from "./Vos/TaskAchievePopInfoVo";

@RefClass
export class TaskPopMsgView extends BasePopView implements ILateUpdate {
	private readonly MaxNum: number = 2;

	private m_SourceElm?: cc.Node;
	private taskCodeStore: Dictionary<TaskPopType, List<number>> = new Dictionary<TaskPopType, List<number>>();
	private elmCacheStore: Dictionary<string, TaskPopMsgSubView> = new Dictionary<string, TaskPopMsgSubView>();
	private _startY: number;

	public constructor() {
		super();
		this.skinName = "task/prefabs/view/taskPopMsgView";
	}

	onLateUpdate(deltaTime: number): void {

		// 找到时间到了的
		let delElm = new List<string>();
		let nowTime = new Date().getTime();
		let stayTime = TaskPopMsgSubView.MoveStayTime * 1000;
		this.elmCacheStore.foreach((elmId: string, elm: TaskPopMsgSubView) => {
			if (nowTime - elm.info.stayTime > stayTime) {
				delElm.add(elmId);
			}
		});

		// 时间到了，往上移动至消失
		while (delElm.length > 0) {
			let elm = this.elmCacheStore.remove(delElm.pop());
			let fromY = elm.root.y;
			let toY = this._startY;
			elm.move(fromY, toY, false, true);
		}

		// 剩余的按y轴排序，顺序往上顶
		let leftElm = this.elmCacheStore.getValues(true);
		leftElm.sort((elmA: TaskPopMsgSubView, elmB: TaskPopMsgSubView) => {
			return elmB.root.y - elmA.root.y;
		});

		this.elmCacheStore.clear();

		leftElm.forEach((elm: TaskPopMsgSubView, index: number) => {
			let fromY = elm.root.y;
			let toY = this._startY - (elm.height * (index + 1));
			elm.move(fromY, toY);

			this.elmCacheStore.add(`${elm.info.popType}_${elm.info.code}`, elm);
		});

		// 超过两个，则第三个以上向下渐隐消失
		if (leftElm.length > this.MaxNum) {
			for (let i = this.MaxNum, len = leftElm.length; i < len; i++) {
				let elm = leftElm.get(i);
				let fromY = elm.root.y;
				let toY = this._startY - (elm.height * (i + 1));
				elm.move(fromY, toY, true, true);
				this.elmCacheStore.remove(`${elm.info.popType}_${elm.info.code}`);
			}
		}

		// 有新的则继续弹出
		this.updateView();
	}

	public init(root: cc.Node) {
		super.init(root);
		this.isBlockInputEvents = false;
		this.ignoreWidgetTopAdjust = true;
		this.ignoreWidgetBottomAdjust = true;

		EnumUtils.getValues(TaskPopType).forEach((type: number) => {
			this.taskCodeStore.add(type, new List<number>());
		});

		this.m_SourceElm = this.ResBase.getNode("ScaleRoot");
	}

	public addEvents() { }

	public removeEvents() { }

	public updateView() {
		this._startY = (this.root.height + this.m_SourceElm.height) / 2 - DeviceUtils.Ins.statusBarHeight;

		if (this.root == null) {
			UIMgr.Ins.close(TaskPopMsgView);
			return;
		}

		let nowTime = new Date().getTime();
		let info: TaskAchievePopInfoVo = TaskModule.Ins.taskPopInfoQueue.get(0);

		// let info: TaskAchievePopInfoVo = TaskModule.Ins.taskPopInfoQueue.shift();
		if (info == null && this.elmCacheStore.length == 0) {
			UIMgr.Ins.close(TaskPopMsgView);
			return;
		} else if (info == null) {
			return;
		}

		if (info.implTime + info.delayTime > nowTime) {
			return;
		}

		TaskModule.Ins.taskPopInfoQueue.removeAt(0);
		UpdateMgr.Ins.addLateUpdateHandler(this);
		this.showPop(info);
	}

	public showPop(info: TaskAchievePopInfoVo) {
		let elm: TaskPopMsgSubView = null;
		let elmId = `${info.popType}_${info.code}`;
		info.stayTime = new Date().getTime();

		if (this.elmCacheStore.contains(elmId)) {
			elm = this.elmCacheStore.getValue(elmId);
			elm.updateInfo(info);
			elm.move(elm.root.y, elm.toY);
		} else {
			// 创建elm
			elm = PoolMgr.Ins.impl(TaskPopMsgSubView);
			if (!elm.isInit) {
				elm.init(cc.instantiate(this.m_SourceElm));
			}
			if (elm.root.parent == null) {
				this.root.addChild(elm.root);
			}

			let fromY = this._startY;
			let toY = fromY - elm.height;
			elm.updateInfo(info);
			elm.move(fromY, toY);
			elm.addListener(TaskModuleEventType.TaskAchievePopComplete, this.popCompleteHandler, this);

			this.elmCacheStore.foreach((elmId: string, elm: TaskPopMsgSubView) => {
				let fromY = elm.root.y;
				let toY = elm.toY - elm.height;
				elm.move(fromY, toY);
			});

			this.elmCacheStore.add(elmId, elm);
		}
	}

	/**
	 * @description: 动画播放完毕
	 * @param target 对象
	 * @param args 参数
	 */
	private popCompleteHandler(target: TaskPopMsgSubView, args: any[]) {
		target.removeListener(TaskModuleEventType.TaskAchievePopComplete, this.popCompleteHandler, this);
		PoolMgr.Ins.recover(target);
	}

	public clearAll() { }

	protected onClose(): void {
		UpdateMgr.Ins.removeLateUpdateHandler(this);
	}
}
