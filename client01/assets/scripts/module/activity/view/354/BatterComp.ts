import { MathUtils } from "../../../../core/utils/MathUtils";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { SnakeHead } from "./SnakeHead";
import { SnakeResType } from "./SnakeResConfig";
const { ccclass, property } = cc._decorator;

@ccclass
export class BatterComp extends cc.Component {


    @property(cc.Node)
    batterP: cc.Node = undefined

    @property(cc.Node)
    midNode: cc.Node = undefined



    private _isMove: boolean = false
    private _addFun: Function = undefined
    private _snake: SnakeHead = undefined


    private _rangeNum: number = 500
    private _spanTime: number = 2
    private _curTime: number = 0

    protected update(dt: number): void {
        if (this._isMove) {
            //射程内才会发射
            this._curTime += dt
            if (this._snake.dir) {
                let snakePos = this._snake.node.position;
                snakePos = this._snake.node.parent.convertToWorldSpaceAR(snakePos)
                snakePos = this.node.parent.convertToNodeSpaceAR(snakePos);
                let myPos = this.node.position;
                let offSet = Math.sqrt((myPos.x - snakePos.x) * (myPos.x - snakePos.x) + (myPos.y - snakePos.y) * (myPos.y - snakePos.y))
                if (offSet < this._rangeNum) {
                    //转向
                    let dir = snakePos.sub(myPos).normalize()
                    //@ts-ignore
                    let angle = cc.v2(1, 0).signAngle(dir) * 180 / Math.PI;
                    if (angle != 0 && angle != 180) angle *= -1
                    this.batterP.rotation = angle + 180
                    if (this._curTime > this._spanTime) {
                        this._curTime = 0
                        this.addBullet()
                    }
                }
            }
        }
    }

    public initBatter(snakeNode: cc.Node, addFun: Function, _batterTimeArr: number[]) {

        this._snake = snakeNode.getComponent(SnakeHead)
        this._curTime = 0
        this._isMove = true
        this._addFun = addFun

        this._spanTime = MathUtils.getRandomInt(_batterTimeArr[0], _batterTimeArr[1])
    }

    public clearBatter() {
        this._isMove = false
        this._curTime = 0
        this._addFun = undefined
        this._snake = undefined
    }


    protected onDisable(): void {
        this.clearBatter()
    }

    private addBullet() {
        if (this._addFun) {
            //添加定位的坐标
            let pos = this.midNode.position;
            pos = this.midNode.parent.convertToWorldSpaceAR(pos)
            this._addFun(pos)
        }

    }


    public setIcon(config: SnakeResType) {
        this.node.getComponent(GameSprite).source = config.batteryBaseIcon
        this.batterP.getComponent(GameSprite).source = config.batteryPipeIcon
    }


}
