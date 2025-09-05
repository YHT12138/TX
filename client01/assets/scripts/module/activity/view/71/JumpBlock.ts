import { GameSpine } from "../../../../extension/game/GameSpine";
import { JumpPlayer } from "./JumpPlayer";


const { ccclass, property } = cc._decorator;

const curScale = 0.85
const targetScale = 0.9

const cloudSpineAnim = {
    [1]: 'ui_xiangzizhuiluo',
    [2]: 'ui_xiangzizhuiluo',
    [3]: 'ui_xiangzizhuiluo',
    [4]: 'ui_xiangzizhuiluo',
    [5]: 'ui_xiangzizhuiluo',
    [6]: 'ui_xiangzizhuiluo',
    [7]: 'ui_xiangzizhuiluo',
    [8]: 'ui_xiangzizhuiluo',
    [9]: 'ui_xiangzizhuiluo',
    [10]: 'ui_xiangzi',
    [11]: 'ui_xiangzi',
    [12]: 'ui_xiangzi',
    [13]: 'ui_xiangzi',
    [14]: 'ui_xiangzi',
    [15]: 'ui_xiangzi',
}


@ccclass
export class JumpBlock extends cc.Component {
    @property(cc.Node)
    mid: cc.Node = undefined

    @property(cc.Node)
    iconBlock: cc.Node = undefined

    @property(cc.Node)
    cloud: cc.Node = undefined

    @property(GameSpine)
    cloudSpine: GameSpine = undefined



    @property({ type: [cc.Vec2], tooltip: "左右上下", visible() { return this.typeShape == 1 } })
    blockPosUse: Array<cc.Vec2> = [];

    @property({ type: cc.Float, tooltip: "方块形状，1是菱形，0是椭圆" })
    typeShape: number = 0

    @property({ type: cc.Float, tooltip: "长半轴", visible() { return this.typeShape == 0 } })
    a: number = 0

    @property({ type: cc.Float, tooltip: "短半轴", visible() { return this.typeShape == 0 } })
    b: number = 0

    public hero: JumpPlayer = undefined

    public blockType: number = undefined

    /**方块原点没有修改版本 */
    public pos_dianOri: cc.Vec2 = undefined

    private timer: NodeJS.Timeout = undefined

    protected onEnable(): void {
        this.hero = undefined
        this.cloudSpine.node.active = false
        this.cloud.active = false

    }

    protected onDisable(): void {
        this.hero = undefined
        this.cloudSpine.node.active = false
        this.cloud.active = false
        this.stopTimer();
        this.node.stopAllActions();

    }

    getY() {
        return (this.mid.y / curScale) * targetScale
    }

    init(pos_dian: cc.Vec2, blockType: number, isFirst: number, func?: Function) {
        this.iconBlock.scale = targetScale
        this.stopTimer()
        this.cloudSpine.node.active = false
        this.cloud.active = false
        this.blockType = blockType
        let y = this.getY()

        let pos_node = cc.v2(pos_dian.x - this.mid.x, pos_dian.y - y)
        //高一点掉落
        this.node.setPosition(cc.v2(pos_node.x, pos_node.y + 100))
        if (isFirst < 3) {
            //直接设置位置
            this.node.setPosition(pos_node)
            this.cloud.active = true
        }
        else {
            this.timer = setTimeout(() => {
                this.playSpine()
            }, 200);
            let act_1 = cc.moveTo(0.2, cc.v2(pos_node.x, pos_node.y - 10))
            let act_2 = cc.moveTo(0.05, cc.v2(pos_node.x, pos_node.y + 10))
            let act_3 = cc.moveTo(0.05, cc.v2(pos_node.x, pos_node.y - 3))
            let act_4 = cc.moveTo(0.03, cc.v2(pos_node.x, pos_node.y))
            let act_5 = cc.callFunc(function () {
                func && func()
            }, this)
            let act_end = cc.sequence(act_1, act_2, act_3, act_4, act_5)
            this.node.runAction(act_end)
        }
        this.pos_dianOri = pos_dian
    }

    stopTimer() {
        if (this.timer) {
            clearTimeout(this.timer)
            this.timer = undefined
        }
    }

    playSpine() {
        let animation = cloudSpineAnim[this.blockType];
        if (!animation) return;

        this.cloudSpine.node.active = true
        this.cloudSpine.play(animation, false, true)
        this.cloudSpine.setCompleteListener(() => {
            this.cloudSpine.node.active = false
            this.cloud.active = true
            this.stopTimer()
        })
    }

    ///玩家和方块同时收缩
    touchBegin(dt) {
        this.node.scaleY = this.node.scaleY - dt / 6
        if (this.node.scaleY <= 0.8) {
            this.node.scaleY = 0.8
        }
        if (this.node.scaleY > 0.8) {
            this.hero.node.y = this.hero.node.y - dt / 8 * this.iconBlock.height
        }
    }


    touchEnd() {
        let scale_Y = 1 - this.node.scaleY
        let act_1 = cc.scaleTo(scale_Y / 5, 1 + scale_Y / 2)
        let act_2 = cc.scaleTo(scale_Y / 8, 1 - scale_Y / 5)
        let act_3 = cc.scaleTo(scale_Y / 10, 1)
        let end = cc.sequence(act_1, act_2, act_3)
        this.node.runAction(end)
    }






    /**在不在方块内部 */
    checkPosInBlock(pos: cc.Vec2) {
        //将pos转换到节点坐标下
        let endPos = this.node.convertToNodeSpaceAR(pos)
        let x = endPos.x
        let y = endPos.y
        if (this.typeShape == 1) {
            if (this.leftUp(x, y)
                && this.leftDown(x, y)
                && this.rightUp(x, y)
                && this.rightDown(x, y)) {
                return true
            }
            else {
                return false
            }
        }
        else if (this.typeShape == 0) {
            //椭圆,将点转到椭圆中
            let ox = endPos.x
            let oy = endPos.y - this.getY()
            let a = this.a
            let b = this.b
            a = (a / curScale) * targetScale
            b = (b / curScale) * targetScale


            let xx = (ox * ox) / (a * a)
            let yy = (oy * oy) / (b * b)
            return xx + yy <= 1

        }

    }

    //(用于判断左上方，)
    leftUp(x: number, y: number): boolean {
        let pos1 = cc.v2(this.blockPosUse[0])
        let pos2 = cc.v2(this.blockPosUse[2])
        pos1.x = (pos1.x / curScale) * targetScale
        pos1.y = (pos1.y / curScale) * targetScale

        pos2.x = (pos2.x / curScale) * targetScale
        pos2.y = (pos2.y / curScale) * targetScale

        let somy = (y - pos1.y) / (pos2.y - pos1.y)
        let somX = (x - pos1.x) / (pos2.x - pos1.x)
        //大于代表在里面
        return somX > somy
    }

    //左下方，
    leftDown(x: number, y: number): boolean {
        let pos1 = cc.v2(this.blockPosUse[0])
        let pos2 = cc.v2(this.blockPosUse[3])
        pos1.x = (pos1.x / curScale) * targetScale
        pos1.y = (pos1.y / curScale) * targetScale

        pos2.x = (pos2.x / curScale) * targetScale
        pos2.y = (pos2.y / curScale) * targetScale
        let somy = (y - pos1.y) / (pos2.y - pos1.y)
        let somX = (x - pos1.x) / (pos2.x - pos1.x)
        return somX > somy
    }

    //右上方
    rightUp(x: number, y: number): boolean {
        let pos1 = cc.v2(this.blockPosUse[1])
        let pos2 = cc.v2(this.blockPosUse[2])
        pos1.x = (pos1.x / curScale) * targetScale
        pos1.y = (pos1.y / curScale) * targetScale

        pos2.x = (pos2.x / curScale) * targetScale
        pos2.y = (pos2.y / curScale) * targetScale
        let somy = (y - pos1.y) / (pos2.y - pos1.y)
        let somX = (x - pos1.x) / (pos2.x - pos1.x)
        return somX > somy
    }

    //右下（
    rightDown(x: number, y: number): boolean {
        let pos1 = cc.v2(this.blockPosUse[1])
        let pos2 = cc.v2(this.blockPosUse[3])
        pos1.x = (pos1.x / curScale) * targetScale
        pos1.y = (pos1.y / curScale) * targetScale

        pos2.x = (pos2.x / curScale) * targetScale
        pos2.y = (pos2.y / curScale) * targetScale
        let somy = (y - pos1.y) / (pos2.y - pos1.y)
        let somX = (x - pos1.x) / (pos2.x - pos1.x)
        //大于代表在里面
        return somX > somy
    }

    getScore(pos: cc.Vec2) {
        //将pos转换到节点坐标下
        let endPos = this.node.convertToNodeSpaceAR(pos)
        let x = endPos.x
        let y = endPos.y
        let midx = this.mid.x;
        let midy = this.getY()
        let dex = Math.abs(midx - x)
        let dey = Math.abs(midy - y)
        if (dex < 10 && dey < 10) {
            return 2
        }
        else {
            return 1
        }
    }




    // let leftI = this.blockPosUse[0]
    // let rightI = this.blockPosUse[1]
    // let upI = this.blockPosUse[2]
    // let downI = this.blockPosUse[3]
}
