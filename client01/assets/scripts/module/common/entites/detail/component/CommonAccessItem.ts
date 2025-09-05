import { IListItem } from "../../../../../component/ui/list/ListView";
import { WayLO } from "../../../../../config/WayLO";
import { JumpMgr } from "../../../../../core/manager/JumpMgr";
import { ActivityModule } from "../../../../activity/ActivityModule";
const { ccclass, property } = cc._decorator;

@ccclass
export class CommonAccessItem extends cc.Component implements IListItem {
	private _data: any;
	public index: number = 0;
	// public lb_desc: eui.Label;

	@property(cc.Label)
	lb_desc: cc.Label = undefined;

	public set data(data: any) {
		this._data = data;

		if (this._data && this._data.wayCode) {
			let wayC = WayLO.get(this._data.wayCode);
			this.lb_desc.string = wayC.desc;
		} else {
			this.lb_desc.string = i18n("暂无获取途径");
			this.node.on(
				cc.Node.EventType.TOUCH_END,
				() => {
					// MsgUtils.Ins.addMidMsg("暂无获取途径");
				},
				this
			);
		}
	}

	jump() {
		let wayC = WayLO.get(this._data.wayCode);
		this.lb_desc.string = wayC.desc;
		if (wayC.moduleId) {
			if (wayC.moduleId > 100000) {
				ActivityModule.Ins.openViewByCode(wayC.moduleId - 100000);
			} else {
				JumpMgr.Ins.jumpTo(wayC.moduleId);
			}
		}
		this._data.callBack && this._data.callBack();
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.jump, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this.jump, this);
	}

	public get data() {
		return this._data;
	}
}
