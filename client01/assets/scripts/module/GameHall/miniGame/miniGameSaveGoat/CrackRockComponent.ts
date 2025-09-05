
//1
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameConfig } from "./GameConfig";
import { Global } from "./Global";
import { SaveGoatManager } from "./SaveGoatManager";

const { ccclass, property } = cc._decorator;

const hurtColor = new cc.Color(255, 182, 182, 255);

@ccclass
export class CrackRockComponent extends cc.Component {

    @property(GameSpine)
    spine: GameSpine = null;

    @property(cc.RigidBody)
    rigidBody: cc.RigidBody = null;

    @property(cc.PhysicsCollider)
    collider: cc.PhysicsCollider = null;

    private isDead = false;

    onEnable() {
        this.unscheduleAllCallbacks();
        this.isDead = false;
        this.idle();
        cc.Tween.stopAllByTarget(this.node);
    }

    onDisable() {
    }

    hurt() {
        this.isDead = true;
        this.spine.play("liekai");
        cc.tween(this.node).to(1.2, { color: cc.Color.WHITE }).call(() => {
            this.dismiss();
        }).start();
    }

    dismiss() {
        let event = new cc.Event.EventCustom('mini_game_item_removed', true);
        event.detail = this.node;
        this.node.dispatchEvent(event);
    }

    idle() {
        this.spine.play("daiji");
    }

    private groupMask = ["default", "player"];

    onBeginContact(contact: cc.PhysicsContact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (this.isDead || !Global.start || !SaveGoatManager.ins.gameRunning) return;

        if (this.groupMask.includes(otherCollider.node.group)) {
            // if (Math.random() < (GameConfig.stoneCrackPercent / 100)) {
                this.hurt();
            // }
        }
    }

}