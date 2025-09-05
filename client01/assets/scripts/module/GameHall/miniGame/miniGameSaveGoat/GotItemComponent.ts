
//1
import { GameSprite } from "../../../../extension/game/GameSprite";
import { Global } from "./Global";

const { ccclass, property } = cc._decorator;

const hurtColor = new cc.Color(255, 182, 182, 255);

@ccclass
export class GotItemComponent extends cc.Component {

    @property(GameSprite)
    sp: GameSprite = null;

    @property(cc.RigidBody)
    rigidBody: cc.RigidBody = null;

    @property(cc.PhysicsCollider)
    collider: cc.PhysicsCollider = null;

    private isDead = false;

    set Color(v: cc.Color) {
        this.sp.node.color = v;
    }

    onEnable() {
        this.unscheduleAllCallbacks();
        this.isDead = false;
        this.idle();
        cc.Tween.stopAllByTarget(this.sp.node);
    }

    onDisable() {
    }

    hurt() {
        this.isDead = true;
        cc.tween(this.sp.node).to(0.07, { color: hurtColor }).to(0.07, { color: cc.Color.WHITE }).call(() => {
            this.dismiss();
        }).start();
    }

    dismiss() {
        let event = new cc.Event.EventCustom('mini_game_item_removed', true);
        event.detail = this.node;
        this.node.dispatchEvent(event);
    }

    idle() {
        this.Color = cc.Color.WHITE;
    }

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.isDead || !Global.start) return;

        if (otherCollider.node.group == "player") {
            this.hurt();
        } else if (otherCollider.node.group == "default") {
        }
    }

}