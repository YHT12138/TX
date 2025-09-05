/*
 * @Author: your name
 * @Date: 2021-07-20 10:19:47
 * @LastEditTime: 2021-12-07 14:04:19
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/main/TouchEffectView.ts
 */

import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { List } from "../../extension/basecore/List";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";

@RefClass
export class TouchEffectView extends BaseView {
    private _TouchEffectView: GameButton;
    private _gp_effect: cc.Node;
    private _effectPool: List<GameSpine> = new List<GameSpine>();

    // onPlayEndFunc = undefined
    public constructor() {
        super()
        this.skinName = `login/prefabs/view/TouchEffectView`
        // this.onPlayEndFunc = this.onPlayEnd.bind(this)
    }

    public init(root: cc.Node) {
        super.init(root);

        this.isBlockInputEvents = false;

        this._TouchEffectView = this.ResBase.getComponent("TouchEffectView", GameButton);
        // this._gp_effect = this.ResBase.getComponent("gp_effect2", GameSpine);
        this._gp_effect = this.ResBase.getNode("gp_effect");
        this._gp_effect.active = false;
        //移动到屏幕外
        // this._gp_effect.node.x = 720;
        //居然只有加没有移除？
        // this._gp_effect.setCompleteListener(this.onPlayEndFunc)
    }

    private switchTouchThough(source: CommonModule, args: any[]) {
        let touchThough = !!args[0]
        if ((<any>this.root)._touchListener)
            (<any>this.root)._touchListener.setSwallowTouches(touchThough);
    }

    addEvents() {
        this._TouchEffectView.addListener(BtnEventType.OnTouchTap, this.onTouch, this)
        //必须在添加事件之后再覆盖掉 否则会被on改回去
        this.switchTouchThough(undefined, [false])
        CommonModule.Ins.addListener(CommonModuleEventType.BlockTouchEvent, this.switchTouchThough, this)
    }

    removeEvents() {
        this._TouchEffectView.removeListener(BtnEventType.OnTouchTap, this.onTouch, this)
        CommonModule.Ins.removeListener(CommonModuleEventType.BlockTouchEvent, this.switchTouchThough, this)
    }

    // onPlayEnd() {
    //     this._gp_effect.node.x = 720
    // }

    onTouch(source: any, args: any[]) {
        let event: cc.Event.EventTouch = args[0]
        let pos = this.root.convertToNodeSpace(event.touch.getLocation())
        // this._gp_effect.node.x = pos.x - this.root.width / 2
        // this._gp_effect.node.y = pos.y - this.root.height / 2
        // this._gp_effect.play("common_dianji", false, true);

        let p2d = this.getEff();
        p2d.node.active = true;;
        p2d.node.x = pos.x - this.root.width / 2;
        p2d.node.y = pos.y - this.root.height / 2;
        // p2d.addListener(ParticleEventType.End, this.effPlayDone, this);

        p2d.play("common_dianji", false, true);
    }


    private getEff(): GameSpine {
        if (this._effectPool.length > 0) {
            return this._effectPool.removeAt(0);
        }

        let node = cc.instantiate(this._gp_effect);
        let p2d = node.getComponent(GameSpine);
        p2d.setCompleteListener(this.effPlayDone.bind(this, p2d));
        this._TouchEffectView.node.addChild(p2d.node);
        return p2d;
    }

    private effPlayDone(target: GameSpine) {
        target.node.active = false;
        if (!this._effectPool.contains(target)) {
            this._effectPool.add(target);
        }
    }
}