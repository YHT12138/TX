/*
 * @Author: yg
 * @Date: 2022/11/22
 * @Description: ScrollView滚动辅助组件，用于处理嵌套情况下上层无法响应滚动
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property, requireComponent } = cc._decorator;

@ccclass
@requireComponent(cc.ScrollView)
export class ScrollViewScrollHelper extends BaseComponent {
    @property(cc.ScrollView)
    public target: cc.ScrollView = undefined;

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_START, this._onTouchBegan, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMoved, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnded, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancelled, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_START, this._onTouchBegan, this);
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMoved, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnded, this);
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancelled, this);
    }

    private _onTouchBegan(event: cc.Event.EventTouch): void {
        let touch = event.touch;
        if (this.target.content) {
            this.target._handlePressLogic(touch);
        }
        this.target._touchMoved = false;
        this.target._stopPropagationIfTargetIsMe(event);
    }

    private _onTouchMoved(event: cc.Event.EventTouch): void {
        let touch = event.touch;
        if (this.target.content) {
            this.target._handleMoveLogic(touch);
        }
        // Do not prevent touch events in inner nodes
        if (!this.target.cancelInnerEvents) {
            return;
        }

        let deltaMove = touch.getLocation().sub(touch.getStartLocation());
        //FIXME: touch move delta should be calculated by DPI.
        if (deltaMove.mag() > 7) {
            if (!this.target._touchMoved && event.target !== this.target.node) {
                // Simulate touch cancel for target node
                let cancelEvent = new cc.Event.EventTouch(event.getTouches(), event.bubbles);
                cancelEvent.type = cc.Node.EventType.TOUCH_CANCEL;
                cancelEvent.touch = event.touch;
                cancelEvent.simulate = true;
                event.target.dispatchEvent(cancelEvent);
                this.target._touchMoved = true;
            }
        }
        this.target._stopPropagationIfTargetIsMe(event);
    }

    private _onTouchEnded(event: cc.Event.EventTouch): void {
        this.target._dispatchEvent('touch-up');

        let touch = event.touch;
        if (this.target.content) {
            this.target._handleReleaseLogic(touch);
        }
        if (this.target._touchMoved) {
            event.stopPropagation();
        } else {
            this.target._stopPropagationIfTargetIsMe(event);
        }
    }

    private _onTouchCancelled(event: cc.Event.EventTouch): void {
        // Filte touch cancel event send from self
        if (!event.simulate) {
            let touch = event.touch;
            if (this.target.content) {
                this.target._handleReleaseLogic(touch);
            }
        }
        this.target._stopPropagationIfTargetIsMe(event);
    }
}