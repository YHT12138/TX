
//1
import { GameSprite } from "../../../../extension/game/GameSprite";
import { Global } from "./Global";

const { ccclass, property } = cc._decorator;

const hurtColor = new cc.Color(255, 182, 182, 255);

@ccclass
export class GoatComponent extends cc.Component {

    @property(GameSprite)
    sp: GameSprite = null;

    private isDead = false;

    set Color(v: cc.Color) {
        return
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
        this.showFail();
        cc.tween(this.sp.node).to(0.07, {color: hurtColor}).to(0.07, {color: cc.Color.WHITE}).call(() => {
            this.fail();
        }).start();
    }

    fail() {
        this.Color = cc.Color.WHITE;
        if (!Global.start) return;
        Global.start = false;

        this.scheduleOnce(() => {
            let event = new cc.Event.EventCustom('mini_game_save_goat_fail', true);
            event.detail = this;
            this.node.dispatchEvent(event);
        }, 1)
    }


    idle() {
        this.Color = cc.Color.WHITE;
        this.sp.source ='miniGameSaveGoat/ui/new_bricks/glgg_img_goutou'
        let rigidBody = this.node.getComponent(cc.RigidBody);
        if (rigidBody.getJointList().length == 0) {
            rigidBody.gravityScale = 1;
        }

    }

    showFail() {
        this.sp.source ='miniGameSaveGoat/ui/new_bricks/glgg_img_goutou2'
        this.isDead = true;
    }

    private groupMask = ["trap", "water", "enemy"];

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.isDead || !Global.start) return;

        if (this.groupMask.includes(otherCollider.node.group)) {
            this.hurt();
        }
    }

}