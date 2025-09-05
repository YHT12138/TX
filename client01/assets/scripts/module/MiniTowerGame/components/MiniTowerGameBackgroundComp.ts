import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MiniTowerGameConst } from "../module/MiniTowerGameConst";
import { MiniTowerGameModule } from "../module/MiniTowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniTowerGameBackgroundComp extends BaseComponent {
    @property(GameSprite)
    public bg_sky: GameSprite = undefined;

    @property(GameSprite)
    public img_bg: GameSprite = undefined;

    @property(GameSprite)
    public img_dizuo: GameSprite = undefined;

    private bgHeight: number = 0;
    private zoomedHeight: number = 0;
    private _offsetHeight: number = 0;

    private ready: boolean = false;

    protected onEnable(): void {
        this.bgHeight = this.img_bg.node.height;
        this.node.y = 200;
        this.zoomedHeight = (this.bgHeight / 2) - Math.abs(this.img_dizuo.node.y) - (this.img_dizuo.node.height / 2);
    }

    set offsetHeight(vo) {
        this._offsetHeight = (this.bgHeight - vo) / 2;
        this.ready = true;
    }

    protected update(dt: number): void {
        if (!MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameStartNow)) return;
        if (this._offsetHeight > this.node.parent.height) return;
        if (!this.ready) return

        /** 背景移动 */
        MiniTowerGameModule.Ins.getTimeMovement(
            MiniTowerGameConst.moveDownMovement,
            [[this._offsetHeight, this._offsetHeight - (MiniTowerGameModule.Ins.getMoveDownValue({
                pixelsPerFrame: s => s / 2
            }))]],
            (value) => {
                this._offsetHeight = value;
            }
        )

        /** 背景上移 */
        MiniTowerGameModule.Ins.getTimeMovement(
            MiniTowerGameConst.bgInitMovement,
            [[this._offsetHeight, this._offsetHeight - this.zoomedHeight]],
            (value) => {
                this._offsetHeight = value;
            },
            {
                name: "background"
            }
        );

        MiniTowerGameModule.Ins.setVariable(MiniTowerGameConst.bgImgOffset, this._offsetHeight);

        this.node.y = this._offsetHeight;
        // let sky = cc.instantiate(this.bg_sky);
        if (this.node.y < 0) {
            this.bg_sky.node.height = this.bg_sky.node.y + Math.abs(this._offsetHeight);
        }
    }
}