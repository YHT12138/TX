import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../extension/pool/IPoolInstance";
import { ColorUtils } from "../../../extension/utils/ColorUtils";

@RefClass
export class StoryDialogueLabel implements IPoolInstance {
	private _root: cc.Node;

	public init(str: string, color: number) {
		this._root.color = ColorUtils.hexToCCColor(color);
		this._root.getComponent(cc.Label).string = str;
	}

	public get root() {
		return this._root;
	}

	impl(): void {
		if (this._root) {
			return;
		}
		this._root = new cc.Node();
		let label = this._root.addComponent(cc.Label);
		label.fontSize = 26;
		label.lineHeight = 26;
		UIUtils.setCommonFont("stfont_0", label);
	}

	recover(): void {}
}
