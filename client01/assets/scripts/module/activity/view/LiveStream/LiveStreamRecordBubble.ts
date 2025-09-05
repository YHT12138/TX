import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";

@RefClass
export class LiveStreamRecordBubble implements IPoolInstance {
    private _root: cc.Node;
    private _label_player_name: cc.Label;
    private _label_item_name: cc.Label;
    private _toY: number;

    get label_player_name(): cc.Label {
        return this._label_player_name;
    }

    get label_item_name(): cc.Label {
        return this._label_item_name;
    }

    get root(): cc.Node {
        return this._root;
    }

    get toY(): number {
        return this._toY;
    }

    set toY(value: number) {
        this._toY = value;
    }
    public impl(): void {
        if (this._root == null) {
            this._root = new cc.Node("PopRecordItem");
            
            let bg = this._root.addComponent(GameSprite);
            bg.source = "activity/ui/liveStreaming_act/ui/ssy_img_tanpingdi1";
            bg.type = GameSprite.Type.SLICED;

            let layout = this._root.addComponent(cc.Layout);
            layout.type = cc.Layout.Type.HORIZONTAL;
            layout.resizeMode = cc.Layout.ResizeMode.CONTAINER;
            layout.affectedByScale = true;
            layout.paddingLeft = layout.paddingRight = 30;

            this._label_player_name = new cc.Node("lb_player_name").addComponent(cc.Label);
            this._label_player_name.fontSize = 22;
            UIUtils.setCommonFont("stfont_0", this._label_player_name);

            this._label_item_name = new cc.Node("lb_item_name").addComponent(cc.Label);
            this._label_item_name.fontSize = 22;
            this._label_item_name.node.color = ColorUtils.hexToCCColor(0xFFFFFF);
            UIUtils.setCommonFont("stfont_0", this._label_item_name);

            this._label_item_name.verticalAlign = cc.Label.VerticalAlign.CENTER;
            this._label_player_name.verticalAlign = cc.Label.VerticalAlign.CENTER;

            this._root.addChild(this._label_player_name.node);
            this._root.addChild(this._label_item_name.node);
        }
    }

    public recover(): void {
        this._root.stopAllActions();
        if (this._root.parent != null) {
            this._root.removeFromParent();
        }
    }
}