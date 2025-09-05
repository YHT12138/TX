
//1
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import BeeAI from "./ai/BeeAI";
import { GameConfig } from "./GameConfig";
import { Global } from "./Global";
import { GridConfig } from "./GridConfig";
import { buildGrid } from "./libs/Astar";
import { LineLogic } from "./LineLogic";
import { PathFindingManager } from "./utils/PathFindingManager";
import { Tools } from "./utils/Tools";

const v2_0 = new cc.Vec2();
const v2_1 = new cc.Vec2();
const v2_2 = new cc.Vec2();
const v3_0 = new cc.Vec3();

const { ccclass, property } = cc._decorator;

@ccclass
export class SaveGoatManager extends cc.Component {

    public tutorGc: cc.Graphics = null;

    private gc: cc.Graphics = null;

    private touchID = null;

    private dis = 0;

    private line: cc.Node = null;

    private rigid: cc.RigidBody = null;

    private polys: cc.PhysicsPolygonCollider[] = [];

    private points: [number, number][] = [];

    private lineLength = GameConfig.gameLineLength / GameConfig.timeScale;

    private _inited = false;

    private Physics: cc.PhysicsManager;

    private static _ins: SaveGoatManager = null;

    @property(cc.Node)
    bricksLayer: cc.Node = null;

    @property(cc.Node)
    playersLayer: cc.Node = null;

    @property(cc.Node)
    lineLayer: cc.Node = null;

    @property(cc.Node)
    touchNode: cc.Node = null;

    @property(cc.Label)
    levelNameLabel: cc.Label = null;

    @property(cc.Label)
    timerLabel: cc.Label = null;

    @property(cc.Node)
    restartButton: cc.Node = null;

    @property(cc.Node)
    tipsButton: cc.Node = null;

    public mapData: Map<cc.Node, Array<number>> = new Map();


    public static get ins() {
        return this._ins;
    }

    onLoad() {
        SaveGoatManager._ins = this;
    }

    private _curLevel: number = undefined

    init(level: number) {
        this._curLevel = level
        if (!this._inited) {

            PathFindingManager.ins.init(buildGrid(GridConfig.x, GridConfig.y));

            this.Physics = cc.director.getPhysicsManager();

            this.initTutorialLine();

            this.initGameLine();

            this._inited = true;

        }

        this.initPen()
        this.resetLine();

    }

    initPen() {
        this.gc.strokeColor = cc.Color.fromHEX(new cc.Color(), "#2C2C2C");
    }

    initGameLine() {

        this.line = new cc.Node("lineNodeLayer");

        this.lineLength *= Global.screenRatio;


        this.line.parent = this.lineLayer;

        this.rigid = this.line.addComponent(cc.RigidBody);

        this.rigid.type = cc.RigidBodyType.Dynamic;

        this.rigid.gravityScale = 1.8;

        this.rigid.linearDamping = 0;

        this.rigid.angularDamping = 0;

        this.rigid.node.group = "default";

        this.rigid.bullet = true;

        this.gc = this.line.addComponent(cc.Graphics);

        this.gc.lineJoin = 0;

        this.gc.lineCap = 0;

        this.gc.lineWidth = GameConfig.lineWidth;

    }

    initTutorialLine() {

        const tutorialLine = new cc.Node("tutoriallineNodeLayer");

        tutorialLine.parent = this.lineLayer;

        this.tutorGc = tutorialLine.addComponent(cc.Graphics);

        this.tutorGc.lineJoin = 0;
        this.tutorGc.lineCap = 0;

        this.tutorGc.strokeColor = cc.Color.CYAN;

        this.tutorGc.lineWidth = GameConfig.lineWidth;

    }

    onPlayMode: boolean = true;

    enablePlayMode() {
        this.onPlayMode = true;
    }

    disablePlayMode() {
        this.onPlayMode = false;
    }

    protected onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    }

    protected onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        this.rigid.awake = false;
        this.duration = 0;
        this.pauseTimer();
    }

    getUIpos(pos: cc.Vec2): cc.Vec3 {

        v3_0.set(cc.v3(pos.x, pos.y));

        this.lineLayer.convertToNodeSpaceAR(v3_0, v3_0);

        return v3_0;
    }

    resetLine() {
        this.Physics.gravity = v2_0.set(cc.Vec2.ZERO);
        Global.isDraw = false;

        if (this.points.length == 0 && this.polys.length == 0) {
            return;
        }
        this.rigid.linearVelocity = cc.Vec2.ZERO;
        this.rigid.angularVelocity = 0;
        this.rigid.awake = false;
        this.points.length = 0;
        this.line.setPosition(cc.Vec3.ZERO);
        this.line.angle = 0;

        const L = this.polys.length;
        if (L > 0) {
            for (var i = 0; i < L; i++) {
                if (i < 120) {
                    const poly = this.polys[i];
                    Tools.clearPoly(poly);
                } else {
                    const poly = this.polys.pop();
                    Tools.clearPoly(poly);
                    poly.destroy();
                }
            }
        }
        this.gc.clear();



    };

    onTouchStart(event?: cc.Event.EventTouch) {
        if (!this.onPlayMode) {
            return;
        }
        if (!Global.start || Global.drawEnd) return;

        const touch = event.touch as cc.Touch;

        const id = touch.getID();

        if (this.touchID != null) {
            if (id != this.touchID) {
                return;
            }
        } else {

            this.touchID = id;
        }

        if (Global.isDraw) return;

        Global.isDraw = true;

        this.resetLine();

        v2_0.set(touch.getLocation());

        const pos = this.getUIpos(v2_0);

        this.dis = this.lineLength;

    }

    onTouchMove(event?: cc.Event.EventTouch) {
        if (!this.onPlayMode) {
            return;
        }
        if (!Global.start || Global.drawEnd) return;

        const touch = event.touch as cc.Touch;

        const id = touch.getID();

        if (id != this.touchID) {
            return;
        }

        v2_0.set(touch.getDelta());

        this.dis += Math.abs(v2_0.x) + Math.abs(v2_0.y);

        if (this.dis >= this.lineLength) {

            v2_1.set(touch.getLocation());
            const pos = this.getUIpos(v2_1);
            const L = this.points.length;
            if (L == 0) {
                if (!this.checkPoint(v2_1)) {
                    if (this._checkIsOver(pos)) {
                        this.onTouchEnd(event);
                        return
                    }

                    this.gc.moveTo(pos.x, pos.y);
                    this.storePoint(pos);
                }

            } else {
                if (this.checkRay(v2_1, v2_2)) {
                    this.onTouchEnd(event);
                } else {
                    if (this._checkIsOver(pos)) {
                        this.onTouchEnd(event);
                        return
                    }
                    this.gc.lineTo(pos.x, pos.y);
                    this.gc.stroke();
                    this.storePoint(pos);

                }
            }


        }

    }

    private _numUse = 8
    private _checkIsOver(pos: cc.Vec3) {
        if (this._curLevel > 10) {
            return false
        }



        for (let i = 0; i < this.points.length; i++) {
            let val = this.points[i]
            let dex = Math.abs(val[0] - pos.x)
            let dey = Math.abs(val[1] - pos.y)
            if (dex <= this._numUse && dey <= this._numUse) {
                return true
            }
        }
        return false
    }

    storePoint(pos) {
        v2_2.set(v2_1);
        LineLogic.pushPoints(this.points, [pos.x, pos.y]);
        this.dis = 0;
    }

    onTouchEnd(event?: cc.Event.EventTouch) {
        if (!this.onPlayMode) {
            return;
        }
        if (!Global.start || Global.drawEnd) return;
        const touch = event.touch as cc.Touch;

        const id = touch.getID();

        if (id != this.touchID) {
            return;
        }

        this.touchID = null;

        v2_1.set(touch.getLocation());

        const pos = this.getUIpos(v2_1);

        this.drawPhysic();

    }



    drawPhysic() {

        const pL = this.points.length;

        if (pL <= 1) {
            Global.isDraw = false;
            return;
        }

        Global.drawEnd = true;

        let k = 0;

        for (var i = 0; i < pL - 1; i++) {

            if (i == 0) {
                k = 1
            }
            else if (i == (pL - 2)) {
                k = 2;
            }
            else {
                k = 0;
            }

            if (!this.polys[i]) {

                const poly = this.line.addComponent(cc.PhysicsPolygonCollider)

                poly.friction = 0.05;
                poly.density = 0.7;

                this.polys[i] = poly;



            }
            const p1 = this.points[i];
            const p2 = this.points[i + 1];

            LineLogic.setPolyBox(this.polys[i], p1, p2, k);

        }

        if (Global.isTutorial) {
            Global.isTutorial = false;
            this.tutorGc.clear();

        }

        this.scheduleOnce(() => {
            this.rigid.awake = true;

            v2_1.x = 0;
            v2_1.y = GameConfig.gravity * GameConfig.timeScale;
            this.Physics.gravity = v2_1;

            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatStart);
            this.startTimer();

        })

    }

    checkPoint(p0: cc.Vec2): boolean {
        const result = this.Physics.testPoint(p0) as cc.PhysicsCollider;

        if (!result) {
            return false;
        } else {
            return true;

        }
    }

    private groupMask: string[] = ["trap", "player", "brick", "balloon", "enemy", "seesaw", "wall_player"];

    checkRay(p0: cc.Vec2, p1: cc.Vec2): boolean {
        const result = this.Physics.rayCast(p1, p0, cc.RayCastType.Closest) as cc.PhysicsRayCastResult[];
        if (result.length > 0) {
            for (let ret of result) {
                if (this.groupMask.includes(ret.collider.node.group)) {
                    return true;
                }
            }
        }
        return false;
    }

    private duration: number = 0;
    private _setGameTime: number = 0;
    private _gameRunning: boolean = false;

    get gameRunning() {
        return this._gameRunning;
    }

    startTimer() {
        this.duration = 0;
        this._gameRunning = true;
    }

    set setGameTime(setGameTime: number) {
        this._setGameTime = setGameTime;
    }

    pauseTimer() {
        this._gameRunning = false;
    }

    resumeTimer() {
        this._gameRunning = true;
    }

    private triggerUpdateMapWeight() {
        PathFindingManager.ins.clear();
        let nodes = this.mapData.keys();
        let item: cc.Node;
        while (item = nodes.next().value) {
            let data = this.mapData.get(item);
            const isPlayer = (item.name.indexOf("goat") != -1);
            const isEnemy = (item.name.indexOf("bee") != -1);
            const isBrick5 = (item.name.indexOf("brick5") != -1);

            if (!isPlayer && !isEnemy && !isBrick5) {
                for (var x = data[1]; x < data[2]; x++) {
                    for (var y = data[3]; y < data[4]; y++) {
                        PathFindingManager.ins.setNode([x, y]);
                    }
                }
            }
        }

        let center = this.line.position;
        for (let point of this.points) {
            let newPoint = cc.v3(point[0] + center.x, point[1] + center.y, 0);
            newPoint.rotateSelf
        }

        nodes = this.mapData.keys();
        while (item = nodes.next().value) {
            const isBee = (item.name.indexOf("bee") != -1);

            if (isBee) {
                let bee = item.getComponent(BeeAI);
                // bee.resetPath();
            }
        }
    }

    update(dt: number) {
        if (this._gameRunning) {
            this.duration += dt;
            let time = Math.floor(this._setGameTime - this.duration);
            if (time < 0) {
                time = 0;
            }
            this.timerLabel.string = `${time}s`;
            if (this.duration >= this._setGameTime) {
                let hasItem = false;
                for (let children of this.bricksLayer.children) {
                    if (children.name == "item") {
                        hasItem = true;
                        break;
                    }
                }
                if (Global.start && !hasItem) {
                    let event = new cc.Event.EventCustom('mini_game_save_goat_success', true);
                    event.detail = this;
                    this.node.dispatchEvent(event);
                } else {
                    let event = new cc.Event.EventCustom('mini_game_save_goat_fail', true);
                    event.detail = this;
                    this.node.dispatchEvent(event);
                }
                this.pauseTimer();
            }
        } else {
            if (Global.start) {
                this.timerLabel.string = `${this._setGameTime}s`;
                this.timerLabel.node.parent.active = true;
            } else {
                this.timerLabel.node.parent.active = false;
            }
        }
    }

}




