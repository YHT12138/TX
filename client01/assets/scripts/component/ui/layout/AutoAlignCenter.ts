const { ccclass, property } = cc._decorator;

const AutoAlignType = cc.Enum({
	Horizontal: 0,
	Vertical: 1,
});

@ccclass
export class AutoAlignCenter extends cc.Component {
	private _dirty: boolean = false;

	@property({ type: AutoAlignType, tooltip: "布局", visible: true })
	alignType: number = AutoAlignType.Horizontal;

	@property(cc.Float)
	space: number = 0;

	start() {
		// [3]
	}

	onEnable() {
		this.node.on(cc.Node.EventType.CHILD_ADDED, this.onChildrenChanged, this);
		this._dirty = true;
	}

	onDisable() {
		this.node.off(cc.Node.EventType.SIZE_CHANGED, this.onChildrenChanged, this);
	}

	onChildrenChanged() {
		this._dirty = true;
	}

	update(deltaTime: number) {
		if (this._dirty || CC_EDITOR) {
			this._dirty = false;

			let selfUITransform = this.node;
			if (!selfUITransform) return;

			let pointNum = 1;
			for (let i = 0; i < this.node.children.length; i++) {
				let child = this.node.children[i];
				if (!child.active) continue;

				let wc = child.getComponent(cc.Widget);
				if (wc) {
					wc.enabled = false;
				}
				pointNum++;
			}

			switch (this.alignType) {
				case AutoAlignType.Horizontal: {
					let width = selfUITransform.width - this.space * (pointNum - 1);
					let begin = 0 - selfUITransform.width * 0.5;
					let idx = 1;
					for (let i = 0; i < this.node.children.length; i++) {
						let child = this.node.children[i];
						if (!child.active) continue;
						let x = begin + this.space * (idx - 0.5) + (width * idx) / pointNum;
						child.position = new cc.Vec3(x, child.position.y, child.position.z);
						idx++;
					}
					break;
				}
				case AutoAlignType.Vertical: {
					let height = selfUITransform.height - this.space * (pointNum - 1);
					let begin = selfUITransform.height * 0.5;
					let idx = 1;
					for (let i = 0; i < this.node.children.length; i++) {
						let child = this.node.children[i];
						if (!child.active) continue;
						let y = begin - (this.space * (idx - 0.5) + (height * idx) / pointNum);
						child.position = new cc.Vec3(child.position.x, y, child.position.z);
						idx++;
					}
					break;
				}
				default: {
					break;
				}
			}
		}
	}
}

/**
 * [1] Class member could be defined like this.
 * [2] Use `property` decorator if your want the member to be serializable.
 * [3] Your initialization goes here.
 * [4] Your update function goes here.
 *
 * Learn more about scripting: https://docs.cocos.com/creator/3.0/manual/en/scripting/
 * Learn more about CCClass: https://docs.cocos.com/creator/3.0/manual/en/scripting/ccclass.html
 * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.0/manual/en/scripting/life-cycle-callbacks.html
 */
