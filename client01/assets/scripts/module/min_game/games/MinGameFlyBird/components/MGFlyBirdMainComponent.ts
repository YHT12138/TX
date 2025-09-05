/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-03-03 17:22:43
 * @LastEditors: yf
 * @LastEditTime: 2023-04-23 18:29:28
 */

import { Mathf } from "../../../../../extension/basecore/Mathf";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { ComponentListener } from "../../../../../extension/eventListener/ComponentListener";
import { GameButton } from "../../../../../extension/game/GameButton";
import { LogMgr } from "../../../../../extension/log/LogMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";


export enum MGFlyBirdMainComponentEvent {
    Start,
    End,
    CrossObstacle,
    CollisionObstacle,
    TouchBorder,
    Pass,
}

const { ccclass, property } = cc._decorator
@ccclass
export class MGFlyBirdMainComponent extends ComponentListener<MGFlyBirdMainComponentEvent, MGFlyBirdMainComponent> {
    @property({ tooltip: "横向飞行速度，单位：像素/每帧" })
    speed = 2.2;
    @property({ tooltip: "重力加速度，单位：像素/每帧^2" })
    gravity = 3;
    @property({ tooltip: "点击的瞬间向上速度，单位：像素/每帧" })
    power = 200;
    @property({ tooltip: "生命值，单位：点" })
    life = 100;
    @property({ tooltip: "障碍上边界，单位：像素" })
    topLimit = 150;
    @property({ tooltip: "障碍下边界，单位：像素" })
    bottomLimit = 150;
    @property({ tooltip: "小鸟初始高度，单位：像素" })
    startY = 0;

    @property({ tooltip: "障碍生成最小间隔，单位：像素" })
    obstacleMinDistance = 100;
    @property({ tooltip: "障碍生成额外随机间隔，单位：像素" })
    obstacleRandomDistance = 30;

    @property({ tooltip: "障碍最小通过范围，单位：像素" })
    obstacleMinHeight = 50;
    @property({ tooltip: "障碍最大通过范围，单位：像素" })
    obstacleRandomHeight = 100;

    @property({ tooltip: "障碍数量，单位：组" })
    obstacleCount = 5;

    @property({ tooltip: "难度系数，值越大越难，达到最高难度时障碍范围会缩小(0~1)" })
    difficulty = 0.5;

    @property({ tooltip: "达到最大难度的时间，单位：秒" })
    maxDifficultyTime = 100;

    @property({ tooltip: "横向错位，单位：像素" })
    offectX = 0;

    @property({ type: cc.Node, tooltip: "舞台节点" })
    stage: cc.Node = undefined;
    @property({ type: cc.Node, tooltip: "障碍模板，其初始宽度会选取为碰撞检测范围，其y锚点会强制改为0" })
    obstacle: cc.Node = undefined;
    @property({ type: cc.Node, tooltip: "鸟模板，其初始大小会选取为碰撞检测范围" })
    bird: cc.Node = undefined;
    @property({ type: GameButton, tooltip: "点击区域" })
    touchArea: GameButton = undefined;
    @property({ type: cc.Node, tooltip: "背景动画" })
    gp_bg: cc.Node = undefined;

    private _birdHeightDivede2 = 0
    private _safeDistanceInX = 0
    private _flyedDistance = 0
    private _flyCount = 0

    private _obstaclePool: cc.Node[] = []
    private _curLife = 0
    private _curUpSpeed = 0
    //偶数为上 奇数为下
    private _curObstacles: cc.Node[] = []
    private _hasCollisionUuid = {}
    private _hasPassUuid = {}
    private _hasCreateObstacleCount = 0;
    private _gameTime:number = 0;
    private _maxDifficultyTime:number = 0;

    private _obstacleIns: cc.Node = undefined;

    onLoad() {
        this._safeDistanceInX = this.bird.width / 2 + this.obstacle.width / 2
        this._birdHeightDivede2 = this.bird.height / 2

        this._obstacleIns = cc.instantiate(this.obstacle)
        this._obstacleIns.anchorY = 0
        this.obstacle.removeFromParent()
        this.gp_bg.x = 0
    }

    private _isPlaying = false
    public startGame() {
        this._isPlaying = true
        this._flyedDistance = 0
        this._curUpSpeed = 0
        this._curLife = this.life;
        this.bird.y = this.startY;
        this._hasCreateObstacleCount = 0;
        this._gameTime = 0;
        this._maxDifficultyTime = this.maxDifficultyTime;
        this.difficulty = Mathf.clamp(this.difficulty, 0, 1);
        this.maxDifficultyTime = Mathf.clamp(this.maxDifficultyTime, 1, this.maxDifficultyTime);
    }


    public pauseGame() {
        this._isPlaying = false
    }

    public resetGame(): void {
        this._isPlaying = false
        this._flyedDistance = 0
        this._curUpSpeed = 0
        this._curLife = this.life
        this.bird.y = 0
        for (let index in this._curObstacles) {
            let item = this._curObstacles[index]
            this._pushObstacle(item)
        }
        this._curObstacles.length = 0
        this.gp_bg.x = 0
        this._flyCount = 0
        this._gameTime = 0;
        this._maxDifficultyTime = this.maxDifficultyTime;
        this.difficulty = Mathf.clamp(this.difficulty, 0, 1);
        this.maxDifficultyTime = Mathf.clamp(this.maxDifficultyTime, 1, this.maxDifficultyTime);
    }

    public onTouch() {
        this._curUpSpeed = this.power
    }

    protected update(dt: number): void {
        if (!this._isPlaying)
            return
        this._flyedDistance += this.speed * dt * 60
        this.gp_bg.x -= this.speed * dt * 60
        if (this.gp_bg.x < -this.gp_bg.width / 2)
            this.gp_bg.x += this.gp_bg.width / 2

        this._gameTime += dt;
        this._updateObstacle()
        this._updatePos(dt)
        this._updateSpeed(dt)
        this._checkCrossObstacle()
        this._checkCollision()
        this._checkPass()
        this._checkEnd()
    }

    private _updateObstacle() {
        if (this._curObstacles.length <= 0) {
            this._createObstacle()
            return
        }
        let firstOne = this._curObstacles[0]
        if (firstOne.x < -(this.stage.width / 2 + this._obstacleIns.width / 2)) {
            this._pushObstacle(this._curObstacles.shift())
            this._pushObstacle(this._curObstacles.shift())

        }

        let lastOne = this._curObstacles[this._curObstacles.length - 1]
        if (lastOne && lastOne.x < this.stage.width * 0.5 + this._obstacleIns.width) {
            this._createObstacle()
        }
    }


    private _createObstacle() {
        if (this._hasCreateObstacleCount < this.obstacleCount) {
            this._hasCreateObstacleCount++

            let obstacleMinDistance = this.obstacleMinDistance * (1 - Mathf.clamp(this._gameTime / this.maxDifficultyTime, 0, 1) * this.difficulty * 0.5);
            let obstacleMinHeight = this.obstacleMinHeight * (1 - Mathf.clamp(this._gameTime / this.maxDifficultyTime, 0, 1) * this.difficulty * 0.5);

            // LogMgr.log("难度增大:", (1 - Mathf.clamp(this._gameTime / this.maxDifficultyTime, 0, 1) * this.difficulty * 0.5));

            //障碍额外随机间隔
            let randomDistance = RandomUtils.getRandomInt(0, this.obstacleRandomDistance);
            //障碍额外随机通过范围
            let randomHeight = RandomUtils.getRandomInt(0, this.obstacleRandomHeight);
            //障碍最大通过范围
            let obstacleMaxHeight = obstacleMinHeight + randomHeight;


            let topArea = Math.max(-this.stage.height * 0.5, -(this.stage.height * 0.5 - this.topLimit - obstacleMaxHeight * 0.5));
            let bottomArea = Math.min(this.stage.height * 0.5, this.stage.height * 0.5 - this.bottomLimit - obstacleMaxHeight * 0.5);
            let obstacleY = RandomUtils.getRandomInt(topArea, bottomArea);
            // let bottomHeight = Math.random() * (this.stage.height - this.obstacleMinHeight - randomHeight - this.bottomLimit);

            let itemBottom = this._popObstacle();
            // let bottomHeight = Math.random() * (this.stage.height - this.obstacleMinHeight - randomHeight - this.bottomLimit);
            // itemBottom.height = bottomHeight + this.bottomLimit;
            itemBottom.height = this.stage.height * 0.5 - obstacleY - obstacleMaxHeight * 0.5;


            itemBottom.y = -this.stage.height / 2
            itemBottom.scaleY = 1

            let itemTop = this._popObstacle()
            // itemTop.height = this.stage.height - this.obstacleMinHeight - harfRandomHeight - itemBottom.height;
            itemTop.height = this.stage.height * 0.5 + obstacleY - obstacleMaxHeight * 0.5;
            itemTop.y = this.stage.height / 2
            itemTop.scaleY = -1

            itemBottom.x = itemTop.x = this.stage.width * 0.5 + obstacleMinDistance + randomDistance;
            itemTop.x += this.offectX

            //这里的push顺序不能倒
            this._curObstacles.push(itemTop, itemBottom)
        }
    }

    private _updateSpeed(dt: number) {
        this._curUpSpeed -= (this.gravity * 60) * dt
    }

    private _updatePos(dt: number) {
        // distance = speed * t + power * t * t / 2
        this.bird.y += this._curUpSpeed * dt - (this.gravity * 30) * dt * dt

        for (let index in this._curObstacles) {
            let item = this._curObstacles[index]
            item.x -= this.speed * dt * 60
        }
    }

    private _checkCrossObstacle() {
        let obstacleUp = this._curObstacles[0]
        if (obstacleUp && !this._hasPassUuid[obstacleUp.uuid]) {
            let distanceX = this.bird.x - obstacleUp.x - this.bird.width / 2 - this._obstacleIns.width / 2
            if (distanceX > 0) {
                this._hasPassUuid[obstacleUp.uuid] = true
                this._flyCount++
                this.dispatchEvent(MGFlyBirdMainComponentEvent.CrossObstacle)
            }
        }
        if (this.offectX > 0) {
            let obstacleDown = this._curObstacles[1]
            if (obstacleDown && !this._hasPassUuid[obstacleDown.uuid]) {
                let distanceX = this.bird.x - obstacleDown.x - this.bird.width / 2 - this._obstacleIns.width / 2
                if (distanceX > 0) {
                    this._hasPassUuid[obstacleDown.uuid] = true
                    this._flyCount++
                    this.dispatchEvent(MGFlyBirdMainComponentEvent.CrossObstacle)
                }
            }
        }
    }
    private _checkCollision() {
        if (this.bird.y - this._birdHeightDivede2 > this.stage.height / 2
            || this.bird.y + this._birdHeightDivede2 < -this.stage.height / 2) {
            this._curLife = 0
            this.dispatchEvent(MGFlyBirdMainComponentEvent.TouchBorder)
        }


        let obstacleUp = this._curObstacles[0]
        if (obstacleUp && !this._hasCollisionUuid[obstacleUp.uuid]) {
            let distanceX = Math.abs(this.bird.x - obstacleUp.x)
            if (distanceX < this._safeDistanceInX) {
                let safeUp = this.stage.height / 2 - obstacleUp.height
                if (this.bird.y + this._birdHeightDivede2 > safeUp) {
                    this._curLife--
                    this.dispatchEvent(MGFlyBirdMainComponentEvent.CollisionObstacle)
                    this._hasCollisionUuid[obstacleUp.uuid] = true
                }
            }
        }
        let obstacleDown = this._curObstacles[1]
        if (obstacleDown && !this._hasCollisionUuid[obstacleDown.uuid]) {
            let distanceX = Math.abs(this.bird.x - obstacleDown.x)
            if (distanceX < this._safeDistanceInX) {
                let safeDown = obstacleDown.height - this.stage.height / 2
                if (this.bird.y - this._birdHeightDivede2 < safeDown) {
                    this._curLife--
                    this.dispatchEvent(MGFlyBirdMainComponentEvent.CollisionObstacle)
                    this._hasCollisionUuid[obstacleDown.uuid] = true
                }
            }
        }
    }

    private _checkPass() {
        if (this._hasCreateObstacleCount >= this.obstacleCount) {
            if (this._curObstacles.length <= 0) {
                this.dispatchEvent(MGFlyBirdMainComponentEvent.Pass)
            }
        }
    }
    private _checkEnd() {
        if (this._curLife <= 0) {
            this.dispatchEvent(MGFlyBirdMainComponentEvent.End)
        }
    }

    private _popObstacle(): cc.Node {
        if (this._obstaclePool.length > 0) {
            return this._obstaclePool.pop()
        } else {
            let node = cc.instantiate(this._obstacleIns)
            this.stage.addChild(node)
            return node
        }
    }
    private _pushObstacle(obstacle: cc.Node) {
        this._obstaclePool.push(obstacle)
        this._hasCollisionUuid[obstacle.uuid] = false
        this._hasPassUuid[obstacle.uuid] = false
        obstacle.x = Number.MAX_VALUE
    }

    protected onEnable() {
        this.touchArea.addListener(BtnEventType.OnTouchTap, this.onTouch, this)

    }
    protected onDisable() {
        this.touchArea.removeListener(BtnEventType.OnTouchTap, this.onTouch, this)

    }


    getFlyedDistance() {
        return this._flyedDistance
    }
    getCurLife() {
        return this._curLife
    }
    getFlyCount() {
        return this._flyCount
    }
}