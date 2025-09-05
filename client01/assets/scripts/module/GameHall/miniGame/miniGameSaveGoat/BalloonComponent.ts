
//1
import { GameSprite } from "../../../../extension/game/GameSprite";
import { Global } from "./Global";

const { ccclass, property } = cc._decorator;

const hurtColor = new cc.Color(255, 182, 182, 255);

@ccclass
export class BalloonComponent extends cc.Component {

    @property(GameSprite)
    sp: GameSprite = null;

    private isDead = false;

    set Color(v: cc.Color) {
        this.sp.node.color = v;
    }

    onEnable() {
        this.unschedule(this.fail);
        this.isDead = false;
        this.idle();
        cc.Tween.stopAllByTarget(this.sp.node);
    }

    onDisable() {
        let joint = this.node.getComponent(cc.DistanceJoint);
        joint.connectedBody = undefined;
        joint.enabled = false;
    }

    hurt() {
        this.isDead = true;
        cc.tween(this.sp.node).to(0.07, { color: hurtColor }).to(0.07, { color: cc.Color.WHITE }).call(() => {
            this.fail();
        }).start();
    }

    fail() {
        let joint = this.node.getComponent(cc.DistanceJoint);
        if (joint.connectedBody) {
            joint.connectedBody.gravityScale = 1;
            // joint.connectedBody = undefined;
        }
        this.Color = cc.Color.WHITE;
        if (!Global.start) return;

        let event = new cc.Event.EventCustom('mini_game_item_removed', true);
        event.detail = this.node;
        this.node.dispatchEvent(event);
    }

    idle() {
        this.Color = cc.Color.WHITE;
        // this.anm.play(anms.idle);
        let joint = this.node.getComponent(cc.DistanceJoint);
        let rigidBody = this.getComponent(cc.RigidBody);
        rigidBody.gravityScale = -0.1;
        for (let playerNode of Global.players) {
            if ((this.node.y - playerNode.y) > 60 && cc.Vec2.distance(playerNode.position, this.node.position) < 130) {
                rigidBody.gravityScale = -0.5;
                let anchor = cc.v2(0, -115);
                anchor.y = anchor.y * Global.globalScale;
                joint.anchor = anchor;
                joint.connectedBody = playerNode.getComponent(cc.RigidBody);
                joint.connectedBody.gravityScale = 0.1;
                break;
            }
        }
        joint.enabled = true;
    }

    private groupMask = ["trap", "enemy"];

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.isDead || !Global.start) return;

        if (this.groupMask.includes(otherCollider.node.group) && otherCollider.node.name.indexOf("wall") == -1) {
            this.hurt();
        }
    }

}