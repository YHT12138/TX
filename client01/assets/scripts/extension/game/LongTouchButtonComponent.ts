
import { ComponentListener } from "../eventListener/ComponentListener";
import { GameButton } from "./GameButton";
import { TimeMgr } from "../time/TimeMgr";
import { LongTouchEventType } from "../components/GameBtn/LongTouchEventType";

const {ccclass, property, requireComponent } = cc._decorator;

@ccclass
@requireComponent(GameButton)
export default class LongTouchButtonComponent extends ComponentListener<LongTouchEventType, LongTouchButtonComponent> {

    button : GameButton = null;

    @property( {tooltip: "长按触发时长"} )
    longTouchStartTime: number = 0.3;

    @property( {tooltip: "触发事件间隔"} )
    intervalTime: number = 0.1;

    private _isOnTouch: boolean;
    private _touchStartLocation: cc.Vec2;
    private _isLongClick: boolean;
    private _autoBtnTimer: number;

    onLoad() {
        this.button = this.node.getComponent(GameButton);
    }

    onEnable(): void {
        this.button.node.on(cc.Node.EventType.TOUCH_START,  this._onTouchStart, this);
        this.button.node.on(cc.Node.EventType.TOUCH_MOVE,   this._onTouchMove,  this);
        this.button.node.on(cc.Node.EventType.TOUCH_END,    this._onTouchEnd,   this);
        this.button.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd,   this);
    }

    onDisable(): void {
        this.button.node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.button.node.off(cc.Node.EventType.TOUCH_MOVE,  this._onTouchMove,  this);
        this.button.node.off(cc.Node.EventType.TOUCH_END,   this._onTouchEnd,   this);
        this.button.node.off(cc.Node.EventType.TOUCH_CANCEL,this._onTouchEnd,   this);
    }
    
    private _onTouchStart(event: cc.Event.EventTouch) {
        this._isOnTouch = true;
        this._isLongClick = false;
        let location = event.getLocation();
        this._touchStartLocation = location;

        this._clearTimer();
        this._autoBtnTimer = TimeMgr.Ins.callLater(this.longTouchStartTime, () => {
            if (this._isOnTouch) {
                this._isLongClick = true;
                this.dispatchEvent(LongTouchEventType.OnLongTouchStart, event);
                
                this._clearTimer();
                this._autoBtnTimer = TimeMgr.Ins.callInterval(this.intervalTime, () => {
                    if (this._isOnTouch) {
                        this.dispatchEvent(LongTouchEventType.OnTouching, event);
                    }
                })
            }
        })
    }

    private _onTouchMove(event: cc.Event.EventTouch) {
        let location = event.getLocation();
        if (cc.Vec2.distance(location, this._touchStartLocation) > 10) {
            this._isOnTouch = false;
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        this._clearTimer();
        if (!this._isOnTouch) return;

        this._isOnTouch = false;
        if (!this._isLongClick) {
            // BtnEventType.OnTouchTap
        }
    }

    private _clearTimer(): void {
        if (this._autoBtnTimer) {
            TimeMgr.Ins.remove(this._autoBtnTimer);
            this._autoBtnTimer = undefined;
        }
    }

}
