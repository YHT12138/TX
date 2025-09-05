
import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { GameHallModule, GameHallModuleEventType } from "../../../GameHallModule";
import { GameConfig } from "../GameConfig";
import { GridConfig } from "../GridConfig";
import { Tools } from "../utils/Tools";
import { MapItem } from "./MapItem";

const v2_0 = new cc.Vec2();
const v2_1 = new cc.Vec2();
const v3_0 = new cc.Vec3();
const v4_0 = new cc.Vec4();

const { ccclass, property } = cc._decorator;

@ccclass
export class EditorManager extends cc.Component {

    @property(cc.Node)
    touchNode: cc.Node = null;

    @property(cc.Node)
    editLayer: cc.Node = null;

    public item: MapItem = null!;

    public gridmap: cc.Node[][] = [];

    public mapData: Map<cc.Node, Array<number>> = new Map();

    public points: any[] = [];

    public gc: cc.Graphics = null;

    private line: cc.Node = null;

    private gizmo: cc.Node = null;
    private touchID = null;

    private colliderMap: Array<any>[] = [];

    private lineLength = GameConfig.tutorialLineLength / GameConfig.timeScale;
    private dis = 40;

    private isEnd = false;
    private isPlayer = false;

    private static _ins: EditorManager = null;

    public static get ins() {
        return this._ins;
    }

    onLoad() {
        EditorManager._ins = this;
    }

    private _onEditMode: boolean = false;

    public get editMode() {
        return this._onEditMode;
    }

    enableEditor() {
        this._onEditMode = true;
    }

    disableEditor() {
        this._onEditMode = false;
        this.clearLine();
    }

    private inited: boolean = false;

    public init() {
        if (this.inited) {
            return;
        }

        const gizmo = new cc.Node("gizmo");
        gizmo.parent = this.node;
        gizmo.addComponent(GameSprite);
        gizmo.opacity = 170;

        this.gizmo = gizmo;

        this.line = new cc.Node("line");

        this.line.parent = this.editLayer.parent;

        this.gc = this.line.addComponent(cc.Graphics);

        this.gc.lineJoin = 2;

        this.gc.lineCap = 0;
        this.gc.strokeColor = cc.Color.BLACK;

        this.gc.lineWidth = 14;

        for (var i = 0; i < GridConfig.x; i++) {
            this.colliderMap[i] = [];
        }
        this.inited = true;
    }

    onEnable() {
        this.touchNode.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);

    }


    onDisable() {
        this.touchNode.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);

    }

    clear() {
        this.mapData.clear();
        this.clearLine();

        for (var i = 0; i < GridConfig.x; i++) {
            this.colliderMap[i] = [];
        }
        this.editLayer.destroyAllChildren();

    }


    setGridSelect(pos?: cc.Vec3, range?: number[]) {

        if (!pos) {
            return;
        }

        const xx = Math.ceil(range[0] % 2);
        const yy = Math.ceil(range[1] % 2);

        const x = (xx == 1) ? Math.floor(GridConfig.x * 0.5 + (pos.x) / GridConfig.size) : Math.round(GridConfig.x * 0.5 + (pos.x) / GridConfig.size);
        const y = (yy == 1) ? Math.floor(GridConfig.y * 0.5 + (pos.y) / GridConfig.size) : Math.round(GridConfig.y * 0.5 + (pos.y) / GridConfig.size);

        this.gizmo.setPosition((x + (xx - GridConfig.x) * 0.5) * GridConfig.size, (y + (yy - GridConfig.y) * 0.5) * GridConfig.size);

        const width = Math.floor(range[0] / 2);
        const height = Math.floor(range[1] / 2);

        v4_0.x = (x - width);
        v4_0.y = (x + width + 1 * xx);
        v4_0.z = (y - height);
        v4_0.w = (y + height + 1 * yy);

        const boarder = (v4_0.x < 0 || v4_0.y > GridConfig.x);
        if (boarder) {
            return;
        }

        const result = this.checkCollider();

        if (result) {

            if (this.item.isDelete) {
                this.deleteItem(result);
            } else if (this.item.isRotate) {
                if (this.isEnd) {
                    this.rotateItem(result);
                }

            } else {
            }

            return;
        }
        if ((this.item.isBrush || this.isEnd) && !this.item.isDelete && !this.item.isRotate) {
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatEditorAddItem, [this.item.node.name, v4_0.x, v4_0.y, v4_0.z, v4_0.w, 0]);
        }

    }

    rotateItem(result) {
        const item = result[5] as cc.Node;

        if (item) {
            item.angle = Tools.getNextAngle(result[4]);
            result[4] = Tools.getNextAngleIndex(result[4]);
        }

    }

    deleteItem(result) {
        v4_0.x = result[0];
        v4_0.y = result[1];
        v4_0.z = result[2];
        v4_0.w = result[3];
        for (var i = v4_0.x; i < v4_0.y; i++) {
            for (var j = v4_0.z; j < v4_0.w; j++) {
                this.colliderMap[i][j] = null;
            }
        }
        const item = result[5] as cc.Node;

        if (item) {
            this.mapData.delete(item);
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatEditorDeleteItem, [result[0], result[1], result[2], result[3]], item);
        }
    }


    setItem(data: any[], item: cc.Node) {

        v4_0.x = data[1];
        v4_0.y = data[2];
        v4_0.z = data[3];
        v4_0.w = data[4];

        this.mapData.set(item, [v4_0.x, v4_0.y, v4_0.z, v4_0.w]);
        if ((item.name.indexOf("brick5") == -1)) {
            for (var x = v4_0.x; x < v4_0.y; x++) {
                for (var y = v4_0.z; y < v4_0.w; y++) {
                    this.colliderMap[x][y] = [v4_0.x, v4_0.y, v4_0.z, v4_0.w, data[5], item];
                }
            }
        }
    }

    checkCollider() {
        for (var i = v4_0.x; i < v4_0.y; i++) {
            for (var j = v4_0.z; j < v4_0.w; j++) {
                const result = this.colliderMap[i][j];
                if (result) {
                    return result;
                    break;
                }
            }
        }
        return null;
    }

    onTouchStart(event: cc.Event.EventTouch): void {
        if (!this._onEditMode) {
            return;
        }
        const touch = event.touch;

        const id = touch.getID();

        if (this.touchID != null) {
            return;
        } else {
            this.touchID = id;
        }

        this.isEnd = false;
        v2_0.set(event.getLocation());

        const pos = this.getUIpos(v2_0);

        if (this.item.isDraw) {

            this.dis = this.lineLength;

            this.clearLine();

            return;

        }

        this.isPlayer = (this.item.name.indexOf("player") != -1) ? true : false;

        const halfHeight = GridConfig.safeY * GridConfig.size * 0.5;

        if (this.item.isDraw) {

            this.dis = this.lineLength;

            this.clearLine();

            return;

        }

        if (pos.y < halfHeight && pos.y > - halfHeight + 75) {

            this.changeGizmo();

            this.setGridSelect(pos, this.item.grid);
        } else {
            PopMgr.Ins.addMidMsg(("超出地图边界"));
            this.setGridSelect();
        }

    }

    onTouchMove(event: cc.Event.EventTouch): void {
        if (!this._onEditMode) {
            return;
        }
        const touch = event.touch;

        const id = touch.getID();

        if (id != this.touchID) {
            return;
        }

        v2_0.set(event.getLocation());

        const pos = this.getUIpos(v2_0);


        const halfHeight = GridConfig.safeY * GridConfig.size * 0.5;

        if (this.item.isDraw) {
            this.drawLine(touch, pos);
            return;
        }

        if (pos.y < halfHeight && pos.y > - halfHeight + 75) {

            this.setGridSelect(pos, this.item.grid);

        } else {
            this.setGridSelect();
        }


    }

    onTouchEnd(event: cc.Event.EventTouch): void {
        if (!this._onEditMode) {
            return;
        }
        const touch = event.touch;

        const id = touch.getID();

        if (id != this.touchID) {
            return;
        }

        this.touchID = null;

        this.isEnd = true;

        if (this.item.isDraw) {
            return;
        }
        v2_0.set(event.getLocation());
        const pos = this.getUIpos(v2_0);

        const halfHeight = GridConfig.safeY * GridConfig.size * 0.5;

        if (pos.y < halfHeight && pos.y > - halfHeight + 75) {
            this.setGridSelect(pos, this.item.grid);
        }
        this.gizmo.setPosition(-1000, -1000);
        this.setGridSelect();

    }

    drawLine(touch: cc.Touch, pos: cc.Vec3) {
        v2_1.set(touch.getDelta());
        this.dis += Math.abs(v2_1.x) + Math.abs(v2_1.y);

        if (this.dis > this.lineLength) {

            if (this.points.length == 0) {
                this.gc.moveTo(pos.x, pos.y);

            } else {
                this.gc.lineTo(pos.x, pos.y);
                this.gc.stroke();
            }

            const point = [Math.floor(Tools.fixedTo(pos.x)), Math.floor(Tools.fixedTo(pos.y))];

            this.points.push(point);

            this.dis = 0;
        }

    }

    getUIpos(pos: cc.Vec2): cc.Vec3 {
        v3_0.x = pos.x;
        v3_0.y = pos.y;
        this.node.convertToNodeSpaceAR(v3_0, v3_0);
        return v3_0;
    }

    changeGizmo() {
        const sprite = this.gizmo.getComponent(GameSprite);
        sprite.node.color = this.item.sp.node.color;
        sprite.spriteFrame = this.item.sp.spriteFrame;
        this.gizmo.setContentSize(this.item.size);
    }

    clearLine() {
        this.unscheduleAllCallbacks();
        this.gc.clear();
        this.points.length = 0;
    }

    showTips(levelConfig) {
        this.unscheduleAllCallbacks();
        const lineL = levelConfig.points.length;
        let duration = 0.05;
        if (lineL > 0) {
            for (var i = 0; i < lineL; i++) {

                const pos = levelConfig.points[i];
                if (i == 0) {
                    this.gc.moveTo(pos[0], pos[1]);
                } else {
                    duration += 0.05;
                    this.scheduleOnce(() => {
                        this.gc.lineTo(pos[0], pos[1]);
                        this.gc.stroke();
                    }, duration);
                }
            }
        }
    }

}