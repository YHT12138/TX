import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { TowerGameConst } from "./TowerGameConst";
import { TowerGame } from "./TowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class HookComp extends BaseComponent {
    @property(GameSprite)
    public img_hook: GameSprite = undefined;

    private instanceX: number = 0;
    private instanceY: number = 0;

    private EvnHeight: number = 0;
    private ropeHeight: number = 0;

    protected onEnable(): void {
        this.node.x = this.instanceX = 0;
        // this._ropeHeight = TowerGame.Ins.getVariable(TowerGameConst.ropeHeight);
        // this.instanceY = this.EvnHeight / 2 + this._ropeHeight;
        // this.node.y = this.node.parent.height / 2 + this._ropeHeight;
    }

    set compData(vo) {
        this.ropeHeight = vo.hookHeight;
        this.EvnHeight = vo.EvnHeight;
        this.instanceY = this.EvnHeight / 2 + this.ropeHeight;
        this.node.y = this.EvnHeight / 2 + this.ropeHeight;
    }

    protected update(dt: number): void {
        if (!TowerGame.Ins.getVariable(TowerGameConst.gameStartNow)) return;

        TowerGame.Ins.getTimeMovement(
            TowerGameConst.hookUpMovement,
            [[this.instanceY, this.instanceY + this.ropeHeight]],
            (value) => {
                this.instanceY = value;
            },
            {
                after: () => {
                    this.node.y = this.instanceY = this.EvnHeight / 2 + this.ropeHeight;
                }
            }
        )
        TowerGame.Ins.getTimeMovement(
            TowerGameConst.hookDownMovement,
            [[this.instanceY, this.instanceY - (this.ropeHeight)]],
            (value) => {
                this.instanceY = value
            },
            {
                name: "hook"
            }
        )

        const initialAngle = TowerGame.Ins.getVariable(TowerGameConst.initialAngle);
        let speed = TowerGame.Ins.getSwingVelocity(performance.now());
        let radian = initialAngle * speed;
        this.node.y = this.instanceY;
        this.node.x = this.instanceX;
        TowerGame.Ins.setVariable(TowerGameConst.hookInstanceX, this.instanceX);
        TowerGame.Ins.setVariable(TowerGameConst.hookInstanceY, this.instanceY);
        let angle = radian * 180 / Math.PI;
        this.node.rotation = angle;
    }

} 