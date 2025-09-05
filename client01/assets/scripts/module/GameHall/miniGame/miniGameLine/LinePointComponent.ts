import { GameSpine } from "../../../../extension/game/GameSpine";


const { ccclass, property } = cc._decorator;

@ccclass
export class LinePointComponent extends cc.Component {

    @property(cc.Node)
    grayNode: cc.Node = null;

    @property(cc.Node)
    whiteNode: cc.Node = null;

    @property(cc.Node)
    yellowNode: cc.Node = null;

    @property(cc.Node)
    yellowAnimateNode: cc.Node = null;

    @property(GameSpine)
    yellowSpine: GameSpine = null;

    forceYellow: boolean = false;

    onEnable() {
        cc.Tween.stopAllByTarget(this.grayNode);
        cc.Tween.stopAllByTarget(this.whiteNode);
        cc.Tween.stopAllByTarget(this.yellowNode);
        if (!this.forceYellow) {
            this.setGray();
        } else {
            this.setYellow();
        }
    }

    setGray() {
        this.grayNode.active = true;
        this.whiteNode.active = false;
        this.yellowNode.active = false;
        this.yellowSpine.node.active = false;
        this.yellowAnimateNode.active = false;
    }

    setWhite() {
        this.grayNode.active = false;
        this.whiteNode.active = true;
        this.yellowNode.active = false;
        this.yellowSpine.node.active = false;
        this.yellowAnimateNode.active = false;
    }

    setYellow() {
        this.grayNode.active = false;
        this.whiteNode.active = false;
        this.yellowNode.active = true;
        this.yellowSpine.node.active = false;
        this.yellowAnimateNode.active = false;
    }

    animateWhite() {
        cc.Tween.stopAllByTarget(this.grayNode);
        cc.Tween.stopAllByTarget(this.whiteNode);
        cc.Tween.stopAllByTarget(this.yellowNode);
        this.setWhite();
        this.yellowSpine.node.active = true;
        // cc.tween(this.whiteNode).to(0.25, { scale: 2, opacity: 80 }, cc.easeOut(3.0)).to(0.08, { scale: 1, opacity: 255 }).start();
    }

    animateYellow() {
        cc.Tween.stopAllByTarget(this.grayNode);
        cc.Tween.stopAllByTarget(this.whiteNode);
        cc.Tween.stopAllByTarget(this.yellowNode);
        this.setYellow();
        this.yellowAnimateNode.active = true;
        // cc.tween(this.yellowAnimateNode).repeatForever(cc.tween(this.yellowAnimateNode).to(1.35, { scale: 3, opacity: 0 }, cc.easeOut(3.0)).set({ scale: 1, opacity: 255 }).delay(0.5)).start();
        this.yellowAnimateNode.scale = 0.8;
        this.yellowNode.active = false;
        cc.tween(this.yellowAnimateNode).repeatForever(cc.tween(this.yellowAnimateNode).to(0.5, { scale: 1.2 }).to(0.5, { scale: 0.8 })).start();
    }
}