import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MiniTowerGameConst } from "../module/MiniTowerGameConst";
import { MiniTowerGameEventType, MiniTowerGameModule } from "../module/MiniTowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniTowerGameBlockComp extends BaseComponent {
    public static FallDownTime: number = 0.3;

    @property(GameSprite)
    public img_block: GameSprite = undefined

    private ropeHeight: number = 0;
    private blockWidth: number = 0;
    private blockHeight: number = 0;
    private EvnHeight: number = 0;
    private blockY: number = 0;
    private initBlockY: number = 0;

    public blockStatus: string; // 块状态

    // 竖直方向加速度
    private ay: number = 0;
    // 竖直方向速度
    private vy: number = 0;
    private weightX: number = 0;
    private weightY: number = 0;
    // 开始下落时间
    private startDropTime: number = 0;
    // 向外偏移
    private outwardOffset: number = 0;
    // 正弦值
    private outwardAngle: number = 0;
    // 倾斜长度
    private originHypotenuse: number = 0;
    // 角度
    private angle: number = 0;
    private ready: boolean = false;
    // 倾斜tan
    private tanTop: number = 0;
    // 翻滚速度
    private speed: number = 0;
    // 方块倒下缓动
    private _fallDownTw: cc.Tween = null;

    protected onEnable(): void {
        this.node.x = 0;
        this.node.y = (this.EvnHeight / 2) + this.blockHeight / 2
    }

    protected onDisable(): void {
        if (this._fallDownTw) {
            this._fallDownTw.stop();
            this._fallDownTw = null;
        }
    }

    set compData(vo) {
        this.blockStatus = MiniTowerGameConst.SWING;
        this.blockWidth = vo.blockWidth;
        this.blockHeight = vo.blockHeight;
        this.ropeHeight = vo.ropeHeight;
        this.EvnHeight = vo.EvnHeight;
        this.initBlockY = this.node.y = (this.EvnHeight / 2) + this.blockHeight / 2;
        this.ready = true;
    }

    protected updateBlock(): void {
        if (!MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameStartNow)) return;
        if (!this.ready) return

        const gameTime = performance.now();
        const line = MiniTowerGameModule.Ins.lineNode;

        switch (this.blockStatus) {
            case MiniTowerGameConst.SWING:
                MiniTowerGameModule.Ins.getTimeMovement(
                    MiniTowerGameConst.blockDownMovement,
                    [[this.initBlockY, this.initBlockY - (this.ropeHeight / 2)]],
                    (value) => {
                        this.initBlockY = value
                    },
                    {
                        name: 'block'
                    }
                )
                this.swing();
                break;
            case MiniTowerGameConst.BEFORE_DROP:
                // 重力加速度
                this.ay = MiniTowerGameModule.Ins.pixelsPerFrame(0.0003 * this.EvnHeight)
                this.startDropTime = gameTime;
                this.blockStatus = MiniTowerGameConst.DROP;
                break
            case MiniTowerGameConst.DROP:
                const deltaTime = gameTime - this.startDropTime;
                this.startDropTime = gameTime;
                this.vy += (this.ay * deltaTime);
                let checkY = this.node.y - (this.vy * deltaTime) + (0.5 * this.ay * (deltaTime ** 2));
                const collision = this.checkCollision(line)
                if (checkY - this.blockHeight <= line.y && collision != 1) checkY = line.y + this.blockHeight;
                this.node.y = checkY;
                const blockY = line.y + this.blockHeight;
                switch (collision) {
                    case 1:
                        this.checkBlockOut();
                        break;
                    case 2:
                        this.blockStatus = MiniTowerGameConst.ROTATE_LEFT;
                        this.blockY = blockY;
                        this.outwardOffset = Math.abs(this.node.x - (line.x - (this.blockWidth * 0.6)));
                        this.calRotate();
                        break;
                    case 3:
                        this.blockStatus = MiniTowerGameConst.ROTATE_RIGHT;
                        this.blockY = blockY;
                        this.outwardOffset = Math.abs(this.node.x - (line.x + (this.blockWidth * 0.6)));
                        this.calRotate();
                        break;
                    case 4:
                    case 5:
                        this.blockStatus = MiniTowerGameConst.LAND;
                        const lastSuccessCount = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.successCount);
                        MiniTowerGameModule.Ins.addSuccessCount(() => {
                            MiniTowerGameModule.Ins.dispatchEvent(MiniTowerGameEventType.TOWER_GAME, MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.successCount), collision == 5);
                        });
                        MiniTowerGameModule.Ins.setTimeMovement(MiniTowerGameConst.moveDownMovement, 500);
                        MiniTowerGameModule.Ins.setTimeMovement(MiniTowerGameConst.blockMoveMovement, 500);
                        MiniTowerGameModule.Ins.setTimeMovement(MiniTowerGameConst.lineMoveMovement, 500);
                        this.tanTop = Math.tan(Math.abs(this.node.x) / Math.abs(this.node.y));
                        line.y = blockY;
                        line.x = this.node.x;
                        this.blockY = blockY;

                        MiniTowerGameModule.Ins.updateBlockOffsetX(this.node.x);
                        MiniTowerGameModule.Ins.setTopBlock(this);


                        break;
                    default:
                        break;
                }
                break
            case MiniTowerGameConst.ROTATE_LEFT:
            case MiniTowerGameConst.ROTATE_RIGHT:
                const isRight = this.blockStatus === MiniTowerGameConst.ROTATE_RIGHT;
                this.speed += 5;
                const rotateSpeed = this.speed;
                const isShouldFall = isRight ? this.node.angle < -60 : this.node.angle > 60// 75度
                const leftFix = isRight ? -1 : 1
                if (isShouldFall) {
                    this.node.angle += (rotateSpeed / 8) * leftFix
                    this.node.y -= MiniTowerGameModule.Ins.pixelsPerFrame(this.EvnHeight * 0.7)
                    this.node.x += MiniTowerGameModule.Ins.pixelsPerFrame(720 * 0.3) * -leftFix
                } else {
                    let rotateRatio = ((this.blockWidth / 2) - this.outwardOffset)
                        / (this.blockWidth / 2)
                    rotateRatio = rotateRatio > 0.5 ? rotateRatio : 0.5
                    this.node.angle += rotateSpeed * rotateRatio * leftFix
                    let nodeAngle = this.node.angle
                    let angle: number = 0;
                    if (isRight) {
                        angle = (this.outwardAngle * 180 / Math.PI) + nodeAngle;
                    } else {
                        angle = 180 - (this.outwardAngle * 180 / Math.PI) + nodeAngle
                    }
                    const rotateAxisX = isRight ? line.x + (this.blockWidth / 2)
                        : line.x - (this.blockWidth / 2)
                    const rotateAxisY = line.y;
                    this.node.x = rotateAxisX + (Math.cos(angle * Math.PI / 180) * this.originHypotenuse)
                    this.node.y = rotateAxisY + (Math.sin(angle * Math.PI / 180) * this.originHypotenuse)
                }
                this.checkBlockOut()
                break;
            case MiniTowerGameConst.LAND:
                if (MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.FALL_DOWN)) {
                    break;
                }

                this.speed = 0;
                MiniTowerGameModule.Ins.getTimeMovement(
                    MiniTowerGameConst.blockMoveMovement,
                    [[this.blockY, this.blockY - (MiniTowerGameModule.Ins.getMoveDownValue({ pixelsPerFrame: s => s / 2 }))]],
                    (value) => {
                        this.node.y = value;
                    },
                    {
                        name: this.node.name,
                    },
                )

                this.blockY = this.node.y;
                this.node.x += MiniTowerGameModule.Ins.getLandBlockVelocity(performance.now());
                break;
        }
    }

    private swing() {
        const hookX = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.hookInstanceX);
        const hookY = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.hookInstanceY);
        if (this.blockStatus != MiniTowerGameConst.SWING) return;
        const initialAngle = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.initialAngle);
        let speed = MiniTowerGameModule.Ins.getSwingVelocity(performance.now());
        let radian = initialAngle * speed;
        this.angle = radian * 180 / Math.PI;
        this.node.x = -(hookX + this.ropeHeight * Math.cos((this.angle - 90) * Math.PI / 180));
        this.node.y = hookY + this.ropeHeight * Math.sin((this.angle - 90) * Math.PI / 180) + 10;
    }


    /**
     * 播放方块倒下动画
     * @param x 
     * @param y 
     * @param angle 
     */
    public playFallDown(x: number, y: number, angle: number) {
        this._fallDownTw = cc.tween(this.node).to(MiniTowerGameBlockComp.FallDownTime, { x: x, y: y, angle: angle }).start();
    }

    /** 碰撞检测 */
    private checkCollision(line) {
        let blockWidth = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockWidth);
        let blockHeight = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockHeight);
        let lineWidth = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.lineWidth);
        if (this.node.y - blockHeight <= line.y) {
            if (this.node.x + (blockWidth / 2) < line.x - (blockWidth / 2) || this.node.x - (blockWidth / 2) > line.x + (blockWidth / 2)) {
                return 1;
            }
            if (this.node.x < line.x - (blockWidth * 0.5)) {
                return 2;
            }
            if (this.node.x > line.x + (blockWidth * 0.5)) {
                return 3;
            }
            if (this.node.x > line.x - (blockWidth * 0.05) && this.node.x < line.x + (blockWidth * 0.05)) {
                return 5;
            }
            return 4;
        }
        return 0;
    }

    // 计算角度
    private calRotate() {
        this.outwardAngle = Math.atan(this.blockHeight / Math.abs(this.outwardOffset)); // 正弦值
        this.originHypotenuse = Math.sqrt((this.blockHeight ** 2) + (this.outwardOffset ** 2)); // 倾斜长度
    }

    // 检查是否出界
    private checkBlockOut() {
        if (this.node.y - this.blockHeight <= -(this.EvnHeight / 2)) {
            this.blockStatus = MiniTowerGameConst.OUT;
            this.node.active = false;
            MiniTowerGameModule.Ins.addFailedCount();
        }
    }

}
