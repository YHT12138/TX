import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView23BgComp extends BaseComponent {


    private _speed: number = undefined

    private _canMove: boolean = undefined


    start() {

    }

    update(dt) {
        if (this._canMove) {
            this.node.x += this._speed * dt
            // +10 避免图片中间裂缝
            if (this.node.x >= this.node.width - 10) {
                this.node.x = -this.node.width + 10
            }
        }
    }


    /**设置数据 */
    setSpeed(num: number) {
        this._speed = num
        this._canMove = true
    }

    protected onEnable(): void {
       
    }

    protected onDisable(): void {
        this._canMove = false
    }
}
