import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { TowerGameConst } from "./TowerGameConst";
import { TowerGame } from "./TowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class LineComp extends BaseComponent {
    public collisionX: number;
    public _instanceY: number;

    protected onEnable(): void {
        this.collisionX = 0;
        this.node.x = 0;
        this._instanceY = this.node.y = TowerGame.Ins.getVariable(TowerGameConst.lineInitialOffset);
    }

    set instanceY(vo) {
        this._instanceY = this.node.y = vo;
    }

    protected update(dt: number): void {
        if (!TowerGame.Ins.getVariable(TowerGameConst.gameStartNow)) {
            return;
        }

        TowerGame.Ins.getTimeMovement(
            TowerGameConst.lineMoveMovement,
            [[this.node.y, this.node.y - TowerGame.Ins.getMoveDownValue({ pixelsPerFrame: s => s / 2 })]],
            (value) => {
                this.node.y = value;
            },
            {
                name: 'line'
            }
        )
        const landBlockVelocity = TowerGame.Ins.getLandBlockVelocity(performance.now());
        this.node.x += landBlockVelocity;
        this.collisionX += landBlockVelocity;
    }
}