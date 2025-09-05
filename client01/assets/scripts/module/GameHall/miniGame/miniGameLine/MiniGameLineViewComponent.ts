import { MiniGameLineLO } from "../../../../config/MiniGameLineLO";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { MathUtil } from "../miniGameSaveGoat/utils/MathUtil";
import { LinePointComponent } from "./LinePointComponent";
import { MiniGameLineTipView } from "./MiniGameLineGetTipsView";


const { ccclass, property } = cc._decorator;

class GridConfig {

    static x = 10;
    static y = 22;
    static safeY = 14;
    static size = 75 * 0.9;

}

@ccclass
export class MiniGameLineViewComponent extends cc.Component {

    @property(GameButton)
    private buttonRestart: GameButton = null;
    @property(GameButton)
    private buttonTips: GameButton = null;
    @property(cc.Label)
    private levelLabel: cc.Label = null;
    @property(GameButton)
    private tipsSurfaceNode: GameButton = null;
    @property(cc.Node)
    private guideLineRoot: cc.Node = null;
    @property(cc.Node)
    private linePrefab: cc.Node = null;
    @property(cc.Node)
    private lineBackgroundPrefab: cc.Node = null;
    @property(cc.Node)
    private pointPrefab: cc.Node = null;
    @property(cc.Node)
    private layerLine: cc.Node = null;
    @property(cc.Node)
    private layerPoint: cc.Node = null;
    @property(cc.Node)
    private touchNode: cc.Node = null;
    @property(cc.Node)
    private finger: cc.Node = null;

    private levelConfig: [] = [];
    private points: cc.Node[] = [];
    private pointsMap: Map<cc.Node, cc.Node[]> = new Map();
    private currentSelectPoint: cc.Node = undefined;
    private tipsLine: cc.Node;
    private tipsPoint: cc.Node;
    private firstThreeLine: [cc.Vec2, cc.Vec2][] = [];
    private resetRemainTime: number = 300000;
    private levelOffset: [number, number] = [0, 0];
    private levelId: number;

    onLoad() {
        this.linePrefab.removeFromParent();
        this.lineBackgroundPrefab.removeFromParent();
        this.pointPrefab.removeFromParent();

        this.tipsLine = cc.instantiate(this.linePrefab);
        this.tipsPoint = cc.instantiate(this.pointPrefab);
        this.tipsPoint.getComponent(LinePointComponent).forceYellow = true;
    }

    onEnable() {
        this.buttonRestart.addListener(BtnEventType.OnTouchTap, this.restartGame, this);
        this.buttonTips.addListener(BtnEventType.OnTouchTap, this.requestTips, this);
        this.tipsSurfaceNode.addListener(BtnEventType.OnTouchTap, this.closeTips, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatShowTips, this.showTips, this);
    }

    onDisable() {
        this.buttonRestart.removeListener(BtnEventType.OnTouchTap, this.restartGame, this);
        this.buttonTips.removeListener(BtnEventType.OnTouchTap, this.requestTips, this);
        this.tipsSurfaceNode.removeListener(BtnEventType.OnTouchTap, this.closeTips, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatShowTips, this.showTips, this);
    }

    initLevel(levelId: number, forceTitle: string) {
        this.levelId = levelId;
        this.firstShowTips = true;
        if (this.finger) {
            cc.Tween.stopAllByTarget(this.finger);
            this.finger.active = false;
        }
        this.unscheduleAllCallbacks();
        let lo = MiniGameLineLO.get(levelId);
        if (lo.points && lo.points.length) {
            this.levelOffset = JSON.parse(lo.points);
        }
        this.levelConfig = JSON.parse(lo.mapData);
        this.levelLabel.string = forceTitle ? forceTitle : `第${levelId}关`;
        this.currentSelectPoint = undefined;
        this.resetRemainTime = 300000;
        this.buildLevel();
    }

    buildLevel() {
        this.hasPlayed = false;
        this.hasShownTips = false;

        this.clearMap();

        let posToPoint = new Map<string, cc.Node>();
        for (let line of this.levelConfig) {
            let pos1 = line[0];
            let pos2 = line[1];
            let cache = posToPoint.get(`${pos1[0]}_${pos1[1]}`);
            if (!cache) {
                let newPoint = cc.instantiate(this.pointPrefab);
                this.setPoint(pos1, newPoint);
                newPoint.parent = this.layerPoint;
                this.points.push(newPoint);
                posToPoint.set(`${pos1[0]}_${pos1[1]}`, newPoint);
            }
            cache = posToPoint.get(`${pos2[0]}_${pos2[1]}`);
            if (!cache) {
                let newPoint = cc.instantiate(this.pointPrefab);
                this.setPoint(pos2, newPoint);
                newPoint.parent = this.layerPoint;
                this.points.push(newPoint);
                posToPoint.set(`${pos2[0]}_${pos2[1]}`, newPoint);
            }

            let pointNode1 = posToPoint.get(`${pos1[0]}_${pos1[1]}`);
            let pointNode2 = posToPoint.get(`${pos2[0]}_${pos2[1]}`);
            this.firstThreeLine.push([pointNode1.getPosition(), pointNode2.getPosition()]);
            let array1 = this.pointsMap.get(pointNode1);
            let array2 = this.pointsMap.get(pointNode2);
            if (!array1) {
                array1 = [];
            }
            if (!array2) {
                array2 = [];
            }
            if (array1.indexOf(pointNode2) == -1) {
                array1.push(pointNode2);
            }
            if (array2.indexOf(pointNode1) == -1) {
                array2.push(pointNode1);
            }
            this.pointsMap.set(pointNode1, array1);
            this.pointsMap.set(pointNode2, array2);

            let newLine = cc.instantiate(this.lineBackgroundPrefab);
            this.setLine(pointNode1.getPosition(), pointNode2.getPosition(), newLine);
            newLine.parent = this.layerLine;
        }
        this.scheduleOnce(() => {
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnLineReady);
        }, 0);
    }

    clearMap() {
        this.firstThreeLine.length = 0;
        this.points.length = 0;
        this.pointsMap.clear();
        this.currentSelectPoint = undefined;
        this.layerLine.removeAllChildren();
        this.layerPoint.removeAllChildren();
    }

    onTouchStart(event: cc.Event.EventTouch): void {
        let location = this.touchNode.convertToNodeSpaceAR(event.getLocation());
        for (let point of this.points) {
            if (cc.Vec2.distance(point.getPosition(), location) < (this.pointPrefab.width / 2)) {
                if (this.currentSelectPoint == undefined) {
                    this.currentSelectPoint = point;
                    this.currentSelectPoint.getComponent(LinePointComponent).animateYellow();
                } else {
                    let map = this.pointsMap.get(this.currentSelectPoint);
                    if (map.indexOf(point) != -1) {
                        map.splice(map.indexOf(point), 1);
                        map = this.pointsMap.get(point);
                        map.splice(map.indexOf(this.currentSelectPoint), 1);
                        let newLine = cc.instantiate(this.linePrefab);
                        this.setLine(this.currentSelectPoint.getPosition(), point.getPosition(), newLine);
                        newLine.parent = this.layerLine;
                        this.currentSelectPoint.getComponent(LinePointComponent).setWhite();
                        this.currentSelectPoint = point;
                        point.getComponent(LinePointComponent).animateYellow();
                    } else {
                        continue;
                    }
                }
                this.check();
                return;
            }
        }
        if (this.currentSelectPoint) {
            this.tipsLine.parent = this.layerLine;
            this.tipsPoint.parent = this.layerLine;
            this.tipsPoint.setPosition(location);
            this.setLine(this.currentSelectPoint.getPosition(), location, this.tipsLine);
        }
    }

    onTouchMove(event: cc.Event.EventTouch): void {
        let location = this.touchNode.convertToNodeSpaceAR(event.getLocation());
        for (let point of this.points) {
            if (cc.Vec2.distance(point.getPosition(), location) < (this.pointPrefab.width / 2)) {
                if (this.currentSelectPoint) {
                    let map = this.pointsMap.get(this.currentSelectPoint);
                    if (map.indexOf(point) != -1) {
                        map.splice(map.indexOf(point), 1);
                        map = this.pointsMap.get(point);
                        map.splice(map.indexOf(this.currentSelectPoint), 1);
                        let newLine = cc.instantiate(this.linePrefab);
                        this.setLine(this.currentSelectPoint.getPosition(), point.getPosition(), newLine);
                        newLine.parent = this.layerLine;
                        this.currentSelectPoint.getComponent(LinePointComponent).setWhite();
                        this.currentSelectPoint = point;

                        point.getComponent(LinePointComponent).animateYellow();
                        this.check();
                        return;
                    } else {
                        continue;
                    }
                }
            }
        }
        if (this.currentSelectPoint) {
            this.tipsLine.parent = this.layerLine;
            this.tipsPoint.parent = this.layerLine;
            this.tipsPoint.setPosition(location);
            this.setLine(this.currentSelectPoint.getPosition(), location, this.tipsLine);
        }
    }

    onTouchEnd(event: cc.Event.EventTouch): void {
        this.tipsLine.removeFromParent();
        this.tipsPoint.removeFromParent();
    }

    check() {
        this.hasPlayed = true;
        let success = true;
        this.pointsMap.forEach((value) => {
            if (value && value.length) {
                success = false;
            }
        });
        if (success) {
            this.onSuccess();
        } else {
            if (this.resetRemainTime <= 0) {
                let map = this.pointsMap.get(this.currentSelectPoint);
                if (!map || map.length == 0) {
                    this.scheduleOnce(() => {
                        this.onFail();
                    }, 0.8);
                }
            }
        }
    }

    onSuccess() {
        for (let point of this.points) {
            point.getComponent(LinePointComponent).animateWhite();
        }
        this.scheduleOnce(() => {
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnLineSuccess);
        }, 0.8);

    }

    onFail() {
        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnLineFail);
    }

    hasShownTips: boolean = false;

    private firstShowTips: boolean = true;

    showTips() {
        this.hasShownTips = true;
        this.guideLineRoot.removeAllChildren();
        this.tipsSurfaceNode.node.active = true;
        let delay = 0;
        let duration = 0.6;
        let count = 0;
        for (let posArray of this.firstThreeLine) {
            if (this.firstShowTips && count > 2) {
                this.firstShowTips = false;
                break;
            }
            let line = cc.instantiate(this.linePrefab);
            line.parent = this.guideLineRoot;
            this.setLineAnimation(posArray[0], posArray[1], line, delay, duration);
            delay += duration;
            count++;
        }
    }

    showTips2() {
        this.guideLineRoot.removeAllChildren();
        this.tipsSurfaceNode.node.active = true;
        if (this.finger) {
            this.finger.active = true;
            let posArray = this.firstThreeLine[0];
            let startPosition = cc.v3(posArray[0]);
            let endPosition = cc.v3(posArray[1]);
            cc.Tween.stopAllByTarget(this.finger);
            cc.tween(this.finger).repeatForever(cc.tween(this.finger).set({ position: startPosition }).to(0.6, { position: endPosition }).delay(0.4)).start();
        }
    }

    closeTips() {
        this.tipsSurfaceNode.node.active = false;
        this.guideLineRoot.removeAllChildren();
        if (this.finger) {
            cc.Tween.stopAllByTarget(this.finger);
            this.finger.active = false;
        }
    }

    restartGame() {
        if (this.resetRemainTime <= 0 || !this.hasPlayed) {
            return;
        }
        this.resetRemainTime--;
        if (this.levelConfig) {
            this.buildLevel();
        }

    }

    hasPlayed: boolean = false;

    setPoint(pos: number[], item: cc.Node) {
        let x = pos[0];
        let y = pos[1];
        y = y + 5;
        let offsetY = GridConfig.size * (1 + this.levelOffset[0]); // WARNING 策划说想整体往上挪1个格子的大小（不重新配置）
        let offsetX = GridConfig.size * this.levelOffset[0];
        const xPos = (x + (x + 1)) * 0.5 * GridConfig.size - (GridConfig.x * GridConfig.size * 0.5) + offsetX;
        const yPos = (y + (y + 1)) * 0.5 * GridConfig.size - (GridConfig.y * GridConfig.size * 0.5) + offsetY;
        item.setPosition(xPos, yPos);
    }

    setLine(position1: cc.Vec2, position2: cc.Vec2, item: cc.Node) {
        item.setPosition(position1.x, position1.y);

        let length = Math.sqrt((position1.x - position2.x) * (position1.x - position2.x) + (position1.y - position2.y) * (position1.y - position2.y));
        item.height = length;
        let radian = Math.atan2(position2.y - position1.y, position2.x - position1.x);
        item.angle = MathUtil.radian2angle(radian) - 90;
    }

    setLineAnimation(position1: cc.Vec2, position2: cc.Vec2, item: cc.Node, delay: number, duration: number) {
        item.setPosition(position1.x, position1.y);

        let length = Math.sqrt((position1.x - position2.x) * (position1.x - position2.x) + (position1.y - position2.y) * (position1.y - position2.y));
        // item.height = length;
        let radian = Math.atan2(position2.y - position1.y, position2.x - position1.x);
        item.angle = MathUtil.radian2angle(radian) - 90;
        cc.tween(item).delay(delay).to(duration, { height: length }).start();
    }

    requestTips() {


        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {
            if (!this.hasShownTips) {
                UIMgr.Ins.open(MiniGameLineTipView, UILayerType.View);
            } else {
                this.showTips();
            }
        }


    }

}