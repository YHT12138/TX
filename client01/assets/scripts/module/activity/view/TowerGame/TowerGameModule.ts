import { CipherCCM } from "crypto";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { Listener } from "../../../../extension/eventListener/Listener";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { BlockComp } from "./BlockComp";
import { TowerGameConst } from "./TowerGameConst";

export enum ActView1071EventType {
    TOWER_GAME,
}

@RefClass
export class TowerGame extends Listener<ActView1071EventType, TowerGame>{
    /**
     * static Instance:TowerGame
     */
    private static _ins: TowerGame;
    public static get Ins(): TowerGame {
        if (this._ins == null) {
            this._ins = new TowerGame();
        }
        return this._ins;
    }

    private timeMovement = {};
    private timeMovementStartArr = [];
    private timeMovementEndArr = [];

    // 上一次时间
    public lastTime: number = 0;
    // FPS
    public fpsCount: number = 0;

    private gameScore: number = 0;

    // 客户端variable值
    private customVariable = {};
    // 实例对象
    public blockObj = {};
    private blockReactionArr = []
    // line节点
    public lineNode: cc.Node;
    // 默认层
    private defaultLayer = "default";
    // 活动code;
    public code;
    // 方块晃动偏移值
    public blockOffsetX: number = 0;
    // 所有方块掉到地面上时x值
    private blockDropXStore: List<number> = new List<number>();
    // 顶部方块
    private topBlockComp: BlockComp = null;

    /** 存取Variable数值 */
    setVariable(key, value) {
        this.customVariable[key] = value;
    }
    getVariable(key, defaultValue = null) {
        const customVariable = this.customVariable[key];
        if (customVariable !== null && customVariable !== undefined) {
            return customVariable
        }
        if (defaultValue !== null) {
            this.setVariable(key, defaultValue)
            return defaultValue
        }
        return null
    }

    /** 初始化盖楼模块 */
    public init() {
        // this.gameEnd();
        this.blockObj[this.defaultLayer] = [];
        this.setVariable(TowerGameConst.successCount, 0);
        this.setVariable(TowerGameConst.failedCount, 0);
    }

    /** FPS */
    public tickFunc() {
        let gameTime = new Date().getTime();
        this.updateFPS(gameTime);
        this.lastTime = gameTime;
    }
    private updateFPS(dt) {
        if (this.lastTime == 0) {
            this.fpsCount = 60;
        } else {
            this.fpsCount = 1000 / (new Date().getTime() - this.lastTime);
        }
    }

    /** 开始动画 */
    public startAnimate(callBack?: Function) {
        const gameStartNow = this.getVariable(TowerGameConst.gameStartNow);
        if (!gameStartNow) return;
        const initialAngle = this.getInitialAngle();
        const lastBlock = this.getInstance(`block_${this.getVariable(TowerGameConst.blockCount)}`);
        if (!lastBlock || [TowerGameConst.LAND || TowerGameConst.OUT].indexOf(lastBlock?.getComponent(BlockComp).blockStatus) > -1) {
            if (this.checkTimeMovement(TowerGameConst.moveDownMovement)) return;
            if (this.checkTimeMovement(TowerGameConst.hookUpMovement)) return;
            if (this.checkTimeMovement(TowerGameConst.blockMoveMovement)) return;
            if (this.checkTimeMovement(TowerGameConst.lineMoveMovement)) return;
            this.setVariable(TowerGameConst.blockCount, this.getVariable(TowerGameConst.blockCount) + 1);
            this.setVariable(TowerGameConst.initialAngle, initialAngle);
            this.setTimeMovement(TowerGameConst.hookDownMovement, 500);
            this.setTimeMovement(TowerGameConst.blockDownMovement, 500);
            callBack && callBack();
        }
    }

    // 获取实例
    getInstance(name, layer = this.defaultLayer) {
        return this.blockObj[layer]?.filter(i => i.name == name)[0];
    }
    // 添加实例
    addInstance(instance, layer = this.defaultLayer) {
        this.blockObj[layer].push(instance);
        // if (instance.trigger) this.blockReactionArr.push(instance);
    }

    setTimeMovement(name, duration) {
        const currentTime = performance.now();
        this.timeMovement[name] = {
            startTime: currentTime,
            endTime: currentTime + duration,
            duration,
            store: {}
        }
    }
    getTimeMovement(name, value, render, option: any = {}) {
        const { before, after } = option;
        const movementInstanceName = option.name || 'default';
        const movement = this.timeMovement[name];
        if (!movement) return;

        if (!movement.processing) {
            this.timeMovementStartArr.push(name);
            movement.store[movementInstanceName] = [];
            value.forEach(v => {
                movement.store[movementInstanceName].push({
                    start: parseFloat(v[0]),
                    end: parseFloat(v[1])
                })
            })
            before && before();
        }
        const processRender = (lastRender = false) => {
            const { duration } = movement;
            let t = duration;
            if (!lastRender) {
                const currentTime = performance.now();
                t = currentTime - movement.startTime;
            }
            const values = movement.store[movementInstanceName].map(v => {
                return ((v.end - v.start) * t / duration) + v.start;
            })
            render.apply(this, values);
        }

        if (this.checkTimeMovement(name)) {
            processRender();
        } else {
            this.timeMovementEndArr.push(name);
            processRender(true);
            after && after();
        }
    }
    checkTimeMovement(name) {
        const movement = this.timeMovement[name] || {};
        return performance.now() <= movement.endTime;
    }
    tickTimeMovement() {
        this.timeMovementStartArr.forEach((name) => {
            this.timeMovement[name].processing = true;
        })
        this.timeMovementStartArr = [];
        this.timeMovementEndArr.forEach((name) => {
            delete this.timeMovement[name];
        })
        this.timeMovementEndArr = [];
    }

    getHookStatus() {
        if (this.checkTimeMovement(TowerGameConst.hookDownMovement)) {
            return TowerGameConst.hookDown
        }
        if (this.checkTimeMovement(TowerGameConst.hookUpMovement)) {
            return TowerGameConst.hookUp
        }
        return TowerGameConst.hookNormal;
    }

    getAngleBase() {
        const successCount = this.getVariable(TowerGameConst.successCount);
        if (this.getVariable(TowerGameConst.hardMode)) {
            return 90
        }

        switch (true) {
            // case successCount < 10:
            //     return 20;
            // case successCount < 20:
            //     return 60;
            default:
                return 20;
            // return 80;
        }
    }

    /** 弧度公式 = 角度 * (PI / 180) */
    getInitialAngle() {
        /** Math.random() 伪随机 */
        let angleBase = this.getAngleBase();
        let rangeRandom = (Math.random() * (angleBase + 5 - angleBase)) + angleBase
        let direction = Math.random() < 0.5 ? -1 : 1;
        return (Math.PI * rangeRandom * direction) / 180;
    }

    /** 获取摆动速度 */
    getSwingVelocity(time) {
        let hard: number = 1;
        return Math.sin(time / (400 / hard));
    }

    pixelsPerFrame(velocity) {
        return velocity / this.fpsCount;
    }

    /** 整体移动方法 */
    getMoveDownValue(store?: any) {
        const pixelsPerFrame = store ? store.pixelsPerFrame : this.pixelsPerFrame.bind(this);
        const successCount = this.getVariable(TowerGameConst.successCount);
        const calHeight = this.getVariable(TowerGameConst.blockHeight)
        if (successCount <= 4) {
            return pixelsPerFrame(calHeight * 1.25);
        }
        return pixelsPerFrame(calHeight * 2);
    }

    /** 已下坠摇晃系数 */
    getLandBlockVelocity(time) {
        const successCount = this.getVariable(TowerGameConst.successCount)
        if (successCount < 5) {
            return 0;
        }
        let hard = 0.004
        return Math.cos(time / 200) * hard * this.blockOffsetX;
    }

    /**
     * 更新方块晃动偏移值
     * @param initX 新添加的方块
     * @returns 
     */
    public updateBlockOffsetX(initX: number) {
        this.blockDropXStore.add(initX);

        let totalX = 0;
        this.blockDropXStore.forEach((x: number) => {
            totalX += x;
        })

        this.blockOffsetX = this.blockDropXStore.length * totalX / 5;
        console.log("更新值", this.blockOffsetX)
    }

    /** 增加SuccessCount */
    addSuccessCount() {
        const lastSuccessCount = this.getVariable(TowerGameConst.successCount);
        const success = lastSuccessCount + 1
        this.setVariable(TowerGameConst.successCount, success);
    }

    /** 判断游戏结束 */
    addFailedCount() {
        const lastFailedCount = this.getVariable(TowerGameConst.failedCount);
        const fialed = lastFailedCount + 1;
        this.setVariable(TowerGameConst.failedCount, fialed);
        if (fialed >= 1) {
            // this.gameEnd();
            this.setVariable(TowerGameConst.gameStartNow, false);
            const successCount = this.getVariable(TowerGameConst.successCount);
            let a: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ grade: successCount })
            }
            ActivityModule.Ins.doCommonOperation(a);
        }
    }

    private fallDoneTimer: number = 0;

    /** 动态更新Block */
    updateInstance() {
        if(!this.getVariable(TowerGameConst.gameStartNow)) return;
        this.blockObj[this.defaultLayer]?.forEach(item => {
            item?.getComponent(BlockComp).updateBlock && item.getComponent(BlockComp).updateBlock();
        })

        // 碰撞到边缘，倒下
        if (this.topBlockComp?.node?.parent) {
            let halfOfWidth = this.topBlockComp.node.width * 0.5;
            if (this.topBlockComp.node.x + halfOfWidth > 360) {
                this.topBlockComp = null;
                this.blockFallDown(-30, () => {
                    this.addFailedCount()
                })
            } else if (this.topBlockComp.node.x - halfOfWidth < -360) {
                this.topBlockComp = null;
                this.blockFallDown(30, () => {
                    this.addFailedCount()
                })
            }
        }

    }
    checkInstance() {
        this.blockObj[this.defaultLayer]?.forEach(item => {
            if (item.node && item.node && item.node.y < -(this.getVariable(TowerGameConst.EvnHeight) / 2)) {
                item.destroy();
            }
        })
    }
    removeInstance(name, layer = this.defaultLayer) {
        const instance = this.getInstance(name, layer);
        if (instance) {
            this.blockObj[layer] = this.blockObj[layer].filter(i => i.name != name);
        }
    }

    getOffsetAvager() {
        const lastSuccessCount = TowerGame.Ins.getVariable(TowerGameConst.successCount);
        if (lastSuccessCount) {
            let offsetCount: number = 0;
            this.blockObj[this.defaultLayer].forEach(item => {
                offsetCount += item.x;

            })
            let a = offsetCount / lastSuccessCount;
            let b = a * lastSuccessCount / 5 / 2;
            return b * 100;
        }
        return 1;

    }

    /**
     * 设置当前顶部方块
     * @param topBlockComp 
     */
    public setTopBlock(topBlockComp: BlockComp) {
        this.topBlockComp = topBlockComp;
    }


    /**
     * 所有放着的方块倒下
     * @param angle 
     */
    public blockFallDown(angle: number, completeHandler: () => void) {
        TowerGame.Ins.setVariable(TowerGameConst.FALL_DOWN, true);

        let minY = Number.MAX_VALUE;
        let minX = 0

        this.blockObj[this.defaultLayer]?.forEach(item => {
            if (item && item.y < minY) {
                minY = item.y
                minX = item.x
            }
        })

        this.blockObj[this.defaultLayer]?.forEach((item: cc.Node, index: number) => {
            if (item?.getComponent(BlockComp)?.playFallDown) {
                let rotatePos = this.rotate(cc.v3(minX, minY), (Math.PI / 180) * angle, cc.v3(item.x, item.y))
                item.getComponent(BlockComp).playFallDown(rotatePos.x, rotatePos.y, angle);
            }
        })


        if (this.fallDoneTimer > 0) {
            TimeMgr.Ins.remove(this.fallDoneTimer);
            this.fallDoneTimer = 0;
        }

        this.fallDoneTimer = TimeMgr.Ins.callLater(BlockComp.FallDownTime, () => {
            this.fallDoneTimer = 0;
            completeHandler && completeHandler();
        })
    }


    gameEnd() {
        this.setVariable(TowerGameConst.gameStartNow, false);
        this.timeMovement = {};
        this.timeMovementStartArr = [];
        this.timeMovementEndArr = [];
        this.blockObj[this.defaultLayer] && this.blockObj[this.defaultLayer].forEach(item => {
            item.destroy();
        })
        this.blockObj[this.defaultLayer] = [];
        this.blockDropXStore.clear();
        this.topBlockComp = null;
        TowerGame.Ins.setVariable(TowerGameConst.FALL_DOWN, false);

        if (this.fallDoneTimer > 0) {
            TimeMgr.Ins.remove(this.fallDoneTimer);
            this.fallDoneTimer = 0;
        }
    }
// 返回点p以点o为圆心逆时针旋转alpha(单位：弧度)后所在的位置

    public rotate(centerPos: cc.Vec3, angle: number, oldPos: cc.Vec3): cc.Vec3 {
        oldPos.x -= centerPos.x;
        oldPos.y -= centerPos.y;

        let newPos = new cc.Vec3();
        newPos.x = oldPos.x * Math.cos(angle) - oldPos.y * Math.sin(angle) + centerPos.x;
        newPos.y = oldPos.y * Math.cos(angle) + oldPos.x * Math.sin(angle) + centerPos.y;
        return newPos

        //         POINT rotate(POINT o, double alpha, POINT p)
        // {
        //     POINT tp;
        //     p.x -= o.x;
        //     p.y -= o.y;
        //     tp.x = p.x * cos(alpha) - p.y * sin(alpha) + o.x;
        //     tp.y = p.y * cos(alpha) + p.x * sin(alpha) + o.y;
        //     return tp;
        // }
    }

    // public rotate2(centerPos: cc.Vec3, angle: number, oldPos: cc.Vec3) {
    //     let newAngle = angle + 90;
    //     let radius = Math.sqrt(Math.pow(oldPos.x - centerPos.x, 2) + Math.pow(oldPos.y - centerPos.y, 2));

    //     let offsetX = oldPos.x - centerPos.x;
    //     let offsetY = oldPos.y - centerPos.y;

    //     let newPos = cc.v3();
    //     newPos.y = Math.sin((Math.PI / 180) * newAngle) * radius + centerPos.y + offsetX;
    //     newPos.x = Math.cos((Math.PI / 180) * newAngle) * radius + centerPos.x + offsetY;
    //     return newPos;
    // }
}