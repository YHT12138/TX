import { SnakeHead } from "./SnakeHead";

const { ccclass, property } = cc._decorator;

@ccclass
export class Joystick extends cc.Component {

    @property(SnakeHead)
    player: SnakeHead = null;

    @property(cc.Node)
    midShowNode: cc.Node = null;

    maxSpeed: number = 5;
    canMove: boolean = false;



    // onEnable() {
    //     this.node.on('touchstart', this.onTouchStart, this);
    //     this.node.on('touchmove', this.onTouchMove, this);
    //     this.node.on('touchend', this.onTouchEnd, this);
    //     this.node.on('touchcancel', this.onTouchEnd, this);
    // }

    // onDisable() {
    //     this.node.off('touchstart', this.onTouchStart, this);
    //     this.node.off('touchmove', this.onTouchMove, this);
    //     this.node.off('touchend', this.onTouchEnd, this);
    //     this.node.off('touchcancel', this.onTouchEnd, this);
    // }




    update(dt) {

        let len = this.midShowNode.position.mag();
        let maxLen = this.node.width / 2;
        let ratio = len / maxLen;

        if (ratio > 1) {
            //@ts-ignore
            let pos = this.midShowNode.position.div(ratio)
            this.midShowNode.setPosition(pos);
            ratio = 1;
        }
    }

    public onTouchStart(event) {
        if (!this.canMove) return;

        let pos = this.node.convertToNodeSpaceAR(event.getLocation());
        this.midShowNode.setPosition(pos);
    }

    public onTouchMove(event) {
        if (!this.canMove) return;


        let posDelta = event.getDelta();
        this.midShowNode.setPosition(this.midShowNode.position.add(posDelta));
        let dir = this.midShowNode.position.normalize();
        this.player.dir = dir;
    }

    public onTouchEnd(event) {

        this.midShowNode.setPosition(cc.v2(0, 0));
    }

}
