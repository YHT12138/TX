
//1
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IMiniGameMatch3CardItem } from "./IMiniGameMatch3CardItem";
import { STATUS } from "./MiniGameMatch3ViewComponent";

const { ccclass, property } = cc._decorator;
@ccclass
export default class MiniGameMatch3ItemComponent extends cc.Component {

    @property(CommonButtonComponent)
    btnRoot: CommonButtonComponent = undefined;

    // @property(cc.Label)
    // lbDebug: cc.Label = undefined;

    @property(GameSprite)
    spIcon: GameSprite = undefined;

    @property(GameSprite)
    spMask: GameSprite = undefined;



    private _data: IMiniGameMatch3CardItem
    // public set sortedQueue(v: Record<Item['id'], number>) {
    //     this._sortedQueue = v
    // }
    public get data() {
        return this._data
    }

    private switchMask(v: boolean) {
        if (v == this.spMask.enabled) return

        cc.Tween.stopAllByTarget(this.spMask.node)
        if (!this.spMask.enabled && v) {
            this.spMask.enabled = v
            this.spMask.node.opacity = 0
        }
        cc.tween(this.spMask.node).to(0.25, { opacity: v ? 200 : 0 }).call(() => {
            this.spMask.enabled = v
        }).start()
    }

    public set status(v: STATUS) {
        this._data.status = v
        this.onStateChanged()
    }

    public get status() {
        return this._data.status
    }

    private onStateChanged() {
        this.btnRoot.enabled = false
        let maskEnabled = false
        if (this._data.status == STATUS.BLOCK || this._data.status == STATUS.GETOUT_BLOCK) {
            maskEnabled = true
        } else if (this._data.status == STATUS.READY || this._data.status == STATUS.GETOUT) {
            this.btnRoot.enabled = true
        }
        this.switchMask(maskEnabled)

        switch (this._data.status) {
            case STATUS.READY:
            case STATUS.BLOCK:
                this.node.x = this._data.x
                this.node.y = this._data.y
                break
            case STATUS.INQUEUE:
                this.node.zIndex = this.node.y
                break
            case STATUS.UNDOING:
                // 最高
                this.node.zIndex = cc.macro.MAX_ZINDEX
                break
            case STATUS.READY:
                this.node.zIndex = this._data.z * 1000 + this._data.y
                break
            case STATUS.GETOUT:
            case STATUS.GETOUT_BLOCK:
                this.node.zIndex = this._data.getOutZ
                break
        }
    }

    public updateData(data: IMiniGameMatch3CardItem) {
        this._data = data
        // debug
        // this.lbDebug.string = `${this._data.z}\n(${this._data.x},${this._data.y})`
        this.onStateChanged()
    }

    public triggerOnClick() {
        let event = new cc.Event.EventCustom('mini_game_match3_collect', true);
        event.detail = this;
        this.node.dispatchEvent(event);
    }

    blockEvent: boolean = false;

    private _onClick2() {
        if (!this.blockEvent) {
            let event = new cc.Event.EventCustom('mini_game_match3_collect', true);
            event.detail = this;
            this.node.dispatchEvent(event);
        }
    }

    public onCollected() {
        this.status = STATUS.INQUEUE
    }

    public onUndo() {
        this.status = STATUS.UNDOING
    }

    public onUndoDone(recoverStatus: STATUS) {
        this.status = recoverStatus
    }

    public onReady() {
        this.status = STATUS.READY
    }

    public onGetout(getOutZ: number) {
        this._data.getOutZ = getOutZ
        this.status = STATUS.GETOUT
    }

    public onDismiss() {
        this.status = STATUS.DISMISS
    }

    public getItemName() {
        return this._data.renderData.name
    }

    public setIcon(name: string) {
        this._data.renderData = {
            name: name
        }
        this.scheduleOnce(() => {
            this.spIcon.source = `MiniGameMatch3/ui/auto/${name}`
        }, 0);

    }

    // LIFE-CYCLE CALLBACKS:

    protected onEnable(): void {
        this.btnRoot.addListener(BtnEventType.OnTouchTap, this._onClick2, this);
    }

    protected onDisable(): void {
        this.btnRoot.removeListener(BtnEventType.OnTouchTap, this._onClick2, this);
    }
}
