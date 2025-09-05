import { BaseComponent } from "../../../extension/components/BaseComponent";
import { TowerGameConst } from "../../activity/view/TowerGame/TowerGameConst";
import { MiniTowerGameModule } from "../module/MiniTowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniTowerGameLineComp extends BaseComponent {
    public collisionX: number;
    public _instanceY: number;

    protected onEnable(): void {
        this.collisionX = 0;
        this.node.x = 0;
        this._instanceY = this.node.y = MiniTowerGameModule.Ins.getVariable(TowerGameConst.lineInitialOffset);
    }

    set instanceY(vo) {
        this._instanceY = this.node.y = vo;
    }

    protected update(dt: number): void {
        if (!MiniTowerGameModule.Ins.getVariable(TowerGameConst.gameStartNow)) {
            return;
        }

        MiniTowerGameModule.Ins.getTimeMovement(
            TowerGameConst.lineMoveMovement,
            [[this.node.y, this.node.y - MiniTowerGameModule.Ins.getMoveDownValue({ pixelsPerFrame: s => s / 2 })]],
            (value) => {
                this.node.y = value;
            },
            {
                name: 'line'
            }
        )
        const landBlockVelocity = MiniTowerGameModule.Ins.getLandBlockVelocity(performance.now());
        this.node.x += landBlockVelocity;
        this.collisionX += landBlockVelocity;
    }
}