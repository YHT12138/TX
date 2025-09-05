import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MiniTowerGameConst } from "../module/MiniTowerGameConst";
import { MiniTowerGameEventType, MiniTowerGameModule } from "../module/MiniTowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniTowerGameHookComp extends BaseComponent {
    @property(GameSprite)
    public img_hook: GameSprite = undefined;

    private instanceX: number = 0;
    private instanceY: number = 0;

    private EvnHeight: number = 0;
    private ropeHeight: number = 0;

    protected onEnable(): void {
        this.node.x = this.instanceX = 0;
    }

    set compData(vo) {
        this.ropeHeight = vo.hookHeight;
        this.EvnHeight = vo.EvnHeight;
        this.instanceY = this.EvnHeight / 2 + this.ropeHeight;
        this.node.y = this.EvnHeight / 2 + this.ropeHeight;
    }

    protected update(dt: number): void {
        if (!MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameStartNow)) return;

        MiniTowerGameModule.Ins.getTimeMovement(
            MiniTowerGameConst.hookUpMovement,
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
        MiniTowerGameModule.Ins.getTimeMovement(
            MiniTowerGameConst.hookDownMovement,
            [[this.instanceY, this.instanceY - (this.ropeHeight)]],
            (value) => {
                this.instanceY = value
            },
            {
                name: "hook"
            }
        )

        const initialAngle = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.initialAngle);
        let speed = MiniTowerGameModule.Ins.getSwingVelocity(performance.now());
        let radian = initialAngle * speed;
        this.node.y = this.instanceY;
        this.node.x = this.instanceX;
        MiniTowerGameModule.Ins.setVariable(MiniTowerGameConst.hookInstanceX, this.instanceX);
        MiniTowerGameModule.Ins.setVariable(MiniTowerGameConst.hookInstanceY, this.instanceY);
        let angle = radian * 180 / Math.PI;
        this.node.rotation = angle;
    }

} 