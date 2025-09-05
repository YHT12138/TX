/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-13 17:53:15
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-31 15:38:57
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { Monitor } from "../../extension/profiler/Monitor";
import { BaseView } from "../../core/view/compoment/BaseView";

@RefClass
export class ProfilerView extends BaseView {
	private content: cc.Node

	private _timeSchel: NodeJS.Timer;

	constructor() {
		super();
		this.skinName = "gm/prefabs/profilerview";
		this.isBlockInputEvents = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.content = this.ResBase.getNode("gp_voew")
	}

	//在此处初始化界面数据
	public initRunData() {
		if (!this._timeSchel) {
			this._timeSchel = setInterval(this._updateInfo.bind(this), 1000);
			this._updateInfo();
		}

		//得把东西都还原到初始状态 不然再次打开会混乱
		// this._list.removeAllChildren()
	}

	public addEvents() {
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
	}

	private _updateInfo() {

		let infos = Monitor.Ins.getProfilerInfo();

		for (let i = 0; i < infos.length; i++) {
			let t = infos[i];
			let child = this.content.children[i];
			if(!child){
				child = new cc.Node();
				child.anchorX = 0;
				let lb = child.addComponent(cc.Label)
				lb.fontSize = 14;
				this.content.addChild(child);
			}
			// child.height = 0
			child.getComponent(cc.Label).string = t.tips;
		}
	}

	public onClose() {
		if (this._timeSchel) {
			clearInterval(this._timeSchel);
			this._timeSchel = undefined;
		}
		super.onClose();
	}
}
