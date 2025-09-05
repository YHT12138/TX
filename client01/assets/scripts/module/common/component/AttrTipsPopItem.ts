import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IPoolInstance } from "../../../extension/pool/IPoolInstance";
import { ResBase } from "../../../extension/view/compoment/ResBase";


@RefClass
export class AttrTipsPopItem implements IPoolInstance {

	private _root:cc.Node;
	private _label:cc.Label;
	private _icon:GameSprite;
	private _toY:number;

	public get label():cc.Label {
		return this._label;
	}
	public get icon():GameSprite {
		return this._icon;
	}

	public get root():cc.Node {
		return this._root;
	}

	public get toY():number {
		return this._toY;
	}
	public set toY(value:number) {
		this._toY = value;
	}

	public impl() {
		if (this._root == null) {
			this._root = new cc.Node("PopAttrItem");

			let layout = this._root.addComponent(cc.Layout);
			layout.type = cc.Layout.Type.HORIZONTAL;
			layout.resizeMode = cc.Layout.ResizeMode.CONTAINER;
			layout.affectedByScale = true;

			this._label = new cc.Node("PopAttrItemLabel").addComponent(cc.Label);
			this._label.verticalAlign = cc.Label.VerticalAlign.CENTER;
			this._label.fontSize = 32;
			UIUtils.setCommonFont("stfont_0", this._label);

			let outline = this._label.node.addComponent(cc.LabelOutline);
			outline.color = new cc.Color(0, 0, 0);
			outline.width = 3;

			this._icon = new cc.Node("PopAttrItemIcon").addComponent(GameSprite);
			this._icon.scale = 0.4;

			this._root.addChild(this._label.node);
			this._root.addChild(this._icon.node);
		}
	}

    public recover() {
		this._icon.source = null;
		this._root.stopAllActions();
		if (this._root.parent != null) {
			this._root.removeFromParent();
		}
	}
}
