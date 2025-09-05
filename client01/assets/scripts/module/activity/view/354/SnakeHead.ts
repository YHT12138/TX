import { UIMgr } from "../../../../core/manager/UIMgr";
import { List } from "../../../../extension/basecore/List";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { SnakeResType } from "./SnakeResConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export class SnakeHead extends cc.Component {

    @property(cc.Prefab)
    bodyPrefab: cc.Prefab = null;


    public dir: cc.Vec3 = null;


    private bodyNum: number = 3
    private sectionLen: number = 30
    private speed: number = 3
    private snakeArray: cc.Node[] = [];

    private _maxlength: number = 0
    private _speedArr: number[] = []
    private nodePool: List<cc.Node> = new List<cc.Node>()

    private movePath: cc.Vec3[] = []

    private _snakeResConfig: SnakeResType = undefined

    update(dt) {
        if (this.dir) {
            this.rotateHead(this.dir);
            this.moveSnake(dt);
        }
    }

    protected onDisable(): void {
        this.dir = null
        this.clearNode()
        this._mapNode = null
        this._snakeResConfig = undefined
    }


    private clearNode() {
        let content = this.node.parent.children;
        for (let i = content.length - 1; i >= 0; i--) {
            if (content[i].name == this.node.name) {
                continue
            }
            this.recoverNode(content[i])
        }
    }

    protected onDestroy(): void {
        for (let i = this.nodePool.length - 1; i >= 0; i--) {
            let one = this.nodePool.get(i);
            one.destroy()
        }
        this.nodePool.clear();
    }

    public init(config: number[], mapNode: cc.Node, resConfig: SnakeResType) {
        this._mapNode = mapNode
        this._snakeResConfig = resConfig


        this._maxlength = config.length
        this._speedArr = config
        this.clearNode()
        this.node.setSiblingIndex(0)
        this.node.active = true;
        this.node.x = -0.5
        this.node.y = 0.5
        this.rotateHead(this.node.position);

        this.snakeArray = [];


        this.snakeArray.push(this.node);
        this.dir = null;

        for (let i = 1; i <= this.bodyNum; i++)
            this.getNewBody();




        this.movePath = [];
        for (let i = 0; i < this.snakeArray.length - 1; i++) {
            let curPos = this.snakeArray[i].position;
            let next = this.snakeArray[i + 1].position
            let div = next.sub(curPos).normalize()
            for (let j = 0; j < this.sectionLen; j++) {
                let savePos = curPos.add(div.mul(j))
                this.movePath.push(savePos);
            }
        }
    }




    private recoverNode(node: cc.Node) {
        node.active = false;
        node.removeFromParent()
        this.nodePool.push(node)
    }

    private getNode(): cc.Node {
        return this.nodePool.pop() ?? cc.instantiate(this.bodyPrefab)
    }

    public getNewBody(curSize?: number) {
        let content = this.node.parent.children;
        if (curSize && curSize >= this._maxlength) {
            return
        }

        let newBody: cc.Node = this.getNode();
        let compSp = newBody.getComponent(GameSprite)
        let curUseLength = content.length + 1

        compSp.source = this._getBodySource(curUseLength % 2)


        newBody.parent = this.node.parent
        newBody.active = true

        if (this.snakeArray.length == 1) {
            let dir = this.node.position.normalize();
            newBody.setPosition(this.node.position.sub(dir.mul(this.sectionLen)));
        }
        else {
            let lastBody = this.snakeArray[this.snakeArray.length - 1];
            let lastBOBody = this.snakeArray[this.snakeArray.length - 2];
            let dir = lastBOBody.position.sub(lastBody.position).normalize();
            let sectionLen = this.sectionLen
            if (curSize) {
                sectionLen = 1
            }
            newBody.setPosition(lastBody.position.sub(dir.mul(sectionLen)));
        }


        this.snakeArray.push(newBody);

        newBody.setSiblingIndex(-this.snakeArray.length)
        let base = this.bodyNum + 1;
        let cur = this.snakeArray.length
        let speed = this._speedArr[cur - base] ?? 3
        this.speed = speed
    }

    private _getBodySource(num: number): string {
        return this._snakeResConfig.snakeBodyArr[num]
    }

    private rotateHead(headPos) {

        let angle = cc.v2(1, 0).signAngle(headPos) * 180 / Math.PI;
        this.node.angle = angle - 90;

    }

    moveSnake(dt) {
        //更新头位置
        let moveDis = this.speed * dt * 60
        let oldPos = this.node.position;
        let moveVec = this.dir.mul(moveDis);
        this.node.position = this.node.position.add(moveVec);
        this.moveMap()
        let newPos: cc.Vec3 = null
        //更新身体位置
        for (let i = 0; i < moveDis; ++i) {
            newPos = oldPos.add(this.dir.mul(i))
            this.movePath.unshift(newPos);
        }
        let bodyLen = this.snakeArray.length;
        for (let i = 1; i < bodyLen; i++) {
            if (i * this.sectionLen < this.movePath.length) {
                this.snakeArray[i].position = this.movePath[i * this.sectionLen];
            }

        }


        if (this.movePath.length > (bodyLen) * (1 + this.sectionLen)) {

            let start = (bodyLen) * (1 + this.sectionLen)

            this.movePath.splice(start)

        }


    }




    private _mapNode: cc.Node
    private _xRange: number = 550
    private _yRange: number = 400
    private moveMap() {

        let targetPos = this.node.position;
        targetPos = this.node.parent.convertToWorldSpaceAR(targetPos)
        targetPos = this._mapNode.convertToNodeSpaceAR(targetPos)

        let x = -targetPos.x
        let y = -targetPos.y
        if (Math.abs(targetPos.x) > this._xRange) {
            x = this._xRange
            if (targetPos.x > 0) {
                x *= -1
            }
        }

        if (Math.abs(targetPos.y) > this._yRange) {
            y = this._yRange
            if (targetPos.y > 0) {
                y *= -1
            }
        }
        this._mapNode.setPosition(cc.v2(x, y))

    }

}



        // let useSpeed = this.speed * dt * 60
        // useSpeed = Number(useSpeed.toFixed(2))


        // let dis = this.dir.mul(useSpeed);
        // let newPos = this.node.position.add(dis)
        // newPos.x = Number((newPos.x).toFixed(2))
        // newPos.y = Number((newPos.y).toFixed(2))
        // this.node.setPosition(newPos);
        // this.moveMap()

        // this.pointsArray.push(this.node.position);


        // //距离间隔帧（dt越小step越大)   速度越大，step越小
        // if (!this._useFloat) {
        //     this._useFloat = 0.6 / dt
        // }

        // let step = this._useFloat / this.speed
        // step = Number(step.toFixed())
        // for (let i = 1; i < this.snakeArray.length; i++) {
        //     if (this.pointsArray.length <= step * i) {
        //         let lastBody = this.snakeArray[this.snakeArray.length - 1];
        //         let lastBOBody = this.snakeArray[this.snakeArray.length - 2];
        //         let dir = lastBOBody.position.sub(lastBody.position).normalize();
        //         dis = dir.mul(useSpeed);
        //         this.snakeArray[i].setPosition(this.snakeArray[i].position.add(dis));
        //     } else {
        //         this.snakeArray[i].setPosition(this.pointsArray[this.pointsArray.length - step * i]);
        //     }
        // }
        // if (this.pointsArray.length > step * (this.snakeArray.length - 1)) {
        //     this.pointsArray.splice(0, 1);

        // }