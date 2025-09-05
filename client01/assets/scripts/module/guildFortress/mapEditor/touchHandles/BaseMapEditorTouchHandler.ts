import { List } from "../../../../extension/basecore/List";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { GuildFortressMapUtil } from "../../map/base/GuildFortressMapUtil";
import { GuildFortressMapBaseTileBrushVo } from "../../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { EditorMap } from "../EditorMap";
import { MapEditorModule } from "../MapEditorModule";
import { MapEditorTouchType } from "../types/MapEditorTouchType";

/**
 * @description: 基础的地编输入响应处理器
 * @author: Zeros
 */
export abstract class BaseMapEditorTouchHandler {

    protected _map: EditorMap;

    //记录鼠标左键按下时位置
    protected _leftDownPosition: cc.Vec2 = cc.Vec2.ZERO;
    //记录鼠标中键按下时位置
    protected _midDownPosition: cc.Vec2 = cc.Vec2.ZERO;
    //记录鼠标右键按下时位置
    protected _rightDownPosition: cc.Vec2 = cc.Vec2.ZERO;
    //是否按下左键
    protected _isLeftDown: boolean = false;
    //是否按下滚轮
    protected _isMidDown: boolean = false;
    //是否按下右键
    protected _isRightDown: boolean = false;
    //延迟键盘计时器
    private _delayKeyBoardTimer: number = 0;
    //按下的按键
    private _keyDownList: List<number> = new List<number>();
    //拖拽状态
    private _isStartDrag: boolean = false;


    //触发点击的最小误差距离
    private readonly ClickMinDistance: number = 2;

    //触发拖拽的最小误差距离
    private readonly DragMinDistance: number = 2;

    private _type: MapEditorTouchType;

    public constructor(type: MapEditorTouchType) {
        this._type = type;
    }

    public get type(): MapEditorTouchType {
        return this._type;
    }

    public startHandler(map: EditorMap, brushVo: GuildFortressMapBaseTileBrushVo): void {
        this._map = map;
        this.updateBrush(brushVo);

        this._map.touchNode.on(cc.Node.EventType.MOUSE_DOWN, this.mouseDownHandler, this);
        this._map.touchNode.on(cc.Node.EventType.MOUSE_UP, this.mouseUpHandler, this);
        this._map.touchNode.on(cc.Node.EventType.MOUSE_MOVE, this.mouseMoveHandler, this);
        this._map.touchNode.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveHandler, this);

        this._map.setMouseLocationChangeHandle((q, r, s) => {
            let [col, row] = GuildFortressMapUtil.cube2OffsetCoordinateFlat(q, r, s);
            MapEditorModule.Ins.curTilePos = cc.v2(col, row);
            this.onMouseMoveIsoPositionHandler(col, row);
        });

        this.clearKeyBoardTimer();

        this._delayKeyBoardTimer = TimeMgr.Ins.callLater(0.1, () => {
            this._delayKeyBoardTimer = 0;
            if (this._map == null) {
                return;
            }
            //cocos将键盘事件的移除操作放在下一帧处理，所以添加侦听也做个延迟，否则无法添加
            cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.keyDownHandler, this);
            cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.keUpHandler, this);
        })
    }

    /**
     * @description: 键盘按下
     * @param {cc} event
     */
    private keyDownHandler(event: cc.Event.EventKeyboard): void {
        if (!this._keyDownList.contains(event.keyCode)) {
            this._keyDownList.add(event.keyCode);
        }

        if (this.isKeyDown(cc.macro.KEY.ctrl, cc.macro.KEY.z)) {
            //撤销
            this._map.undo();
        }

        if (this.isKeyDown(cc.macro.KEY.ctrl, cc.macro.KEY.y)) {
            //撤销
            this._map.redo();
        }


        this.onKeyDownHandler(event.keyCode);
    }

    /**
     * @description: 键盘弹起
     * @param {cc} event
     */
    private keUpHandler(event: cc.Event.EventKeyboard): void {
        if (this._keyDownList.contains(event.keyCode)) {
            this._keyDownList.remove(event.keyCode);
        }
        this.onKeyUpHandler(event.keyCode);
    }

    /**
     * @description: 检查组合按键是否按下
     * @param {array} keyCodes
     */
    protected isKeyDown(...keyCodes: number[]): boolean {
        if (keyCodes == null && keyCodes.length <= 0) {
            return true;
        }

        if (keyCodes.length != this._keyDownList.length)
            return false;

        for (let i = 0; i < keyCodes.length; i++) {
            if (!this._keyDownList.contains(keyCodes[i]))
                return false;
        }

        return true;
    }

    /**
     * @description: 按下
     */
    private mouseDownHandler(event: cc.Event.EventMouse): void {
        let type = event.getButton();
        switch (type) {
            case cc.Event.EventMouse.BUTTON_LEFT:
                //鼠标左键
                this._isLeftDown = true;
                this._leftDownPosition.set(event.getLocation());
                this.onMouseLeftDownHandler(event);

                break;
            case cc.Event.EventMouse.BUTTON_MIDDLE:
                //鼠标中键
                this._isMidDown = true;
                this._midDownPosition.set(event.getLocation());
                this.onMouseMidDownHandler(event);

                break;
            case cc.Event.EventMouse.BUTTON_RIGHT:
                //鼠标右键
                this._isRightDown = true;
                this._rightDownPosition.set(event.getLocation());
                this.onMouseRightDownHandler(event);

                break
        }
    }

    /**
     * @description: 移动
     */
    private mouseMoveHandler(event: cc.Event.EventMouse): void {
        if (this._isMidDown || this._keyDownList.contains(cc.macro.KEY.space)) {
            //中键移动屏幕     
            let cameraMovePos = event.getDelta();
            this._map.moveCameraDelta(cameraMovePos.x, cameraMovePos.y);
        }

        let pos = event.getLocation();
        if (this._isLeftDown && this._leftDownPosition != null && !this._isStartDrag) {
            if (cc.Vec2.distance(this._leftDownPosition, pos) > this.DragMinDistance) {
                this._isStartDrag = true;
                this.onMouseLeftDragStartHandler(this._leftDownPosition);
            }
        }

        if (this._isStartDrag) {
            this.onMouseLeftDragHandler(event);
        }

        this.onMouseMoveHandler(event);
    }

    private mouseLeaveHandler(event: cc.Event.EventMouse): void {
        this._isMidDown = false;
    }

    private mouseUpHandler(event: cc.Event.EventMouse): void {
        let type = event.getButton();
        let pos = event.getLocation();
        switch (type) {
            case cc.Event.EventMouse.BUTTON_LEFT:
                //鼠标左键
                if (this._isLeftDown) {
                    if (cc.Vec2.distance(this._leftDownPosition, pos) <= this.ClickMinDistance) {
                        //触发点击
                        this.onMouseLeftClickHandler(event);
                    }
                    this._isLeftDown = false;
                    if (this._isStartDrag) {
                        this._isStartDrag = false;
                        this.onMouseLeftDragEndHandler(event);
                    }
                }

                this.onMouseLeftUpHandler(event);

                break;
            case cc.Event.EventMouse.BUTTON_MIDDLE:
                //鼠标中键
                if (this._isMidDown) {
                    if (cc.Vec2.distance(this._midDownPosition, pos) <= this.ClickMinDistance) {
                        //触发点击
                        this.onMouseMidClickHandler(event);
                    }
                    this._isMidDown = false;
                    this.onMouseMidDragHandler(event);
                }
                this.onMouseMidUpHandler(event);

                break;
            case cc.Event.EventMouse.BUTTON_RIGHT:
                //鼠标右键
                if (this._isRightDown) {
                    if (cc.Vec2.distance(this._rightDownPosition, pos) <= this.ClickMinDistance) {
                        //触发点击
                        this.onMouseRightClickHandler(event);
                    }
                    this._isRightDown = false;
                    this.onMouseRightDragHandler(event);
                }
                this.onMouseRightUpHandler(event);

                break
        }
    }

    public exitHandler(): void {
        this._map.touchNode.targetOff(this);
        // this._map.camera.node.off(cc.Node.EventType.MOUSE_DOWN, this.mouseDownHandler, this);
        // this._map.camera.node.off(cc.Node.EventType.MOUSE_UP, this.mouseUpHandler, this);
        // this._map.camera.node.off(cc.Node.EventType.MOUSE_MOVE, this.mouseMoveHandler, this);
        // this._map.camera.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveHandler, this);

        if (this._delayKeyBoardTimer <= 0) {
            cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.keyDownHandler, this);
            cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.keUpHandler, this);
        }

        this.clearKeyBoardTimer();

        this._isLeftDown = false;
        this._isRightDown = false;
        this._isMidDown = false;
        this._isStartDrag = false;

        this.resetPosition(this._leftDownPosition);
        this.resetPosition(this._rightDownPosition);
        this.resetPosition(this._midDownPosition);

        this._keyDownList.clear();

        this._map = null;
    }

    protected resetPosition(pos: cc.Vec2): void {
        pos.x = -1;
        pos.y = -1;
    }

    private clearKeyBoardTimer(): void {
        if (this._delayKeyBoardTimer > 0) {
            TimeMgr.Ins.remove(this._delayKeyBoardTimer);
            this._delayKeyBoardTimer = 0;
        }
    }

    public abstract updateBrush(brushVo: GuildFortressMapBaseTileBrushVo): void;

    //鼠标移动响应
    protected onMouseMoveHandler(event: cc.Event.EventMouse): void { };
    //鼠标左键按下响应
    protected onMouseLeftDownHandler(event: cc.Event.EventMouse): void { };
    //鼠标左键放开响应
    protected onMouseLeftUpHandler(event: cc.Event.EventMouse): void { };
    //鼠标左键点击响应
    protected onMouseLeftClickHandler(event: cc.Event.EventMouse): void { };
    //鼠标左键开始拖拽响应
    protected onMouseLeftDragStartHandler(pos: cc.Vec2): void { };
    //鼠标左键拖拽响应
    protected onMouseLeftDragHandler(event: cc.Event.EventMouse): void { };
    //鼠标左键拖拽结束响应
    protected onMouseLeftDragEndHandler(event: cc.Event.EventMouse): void { };
    //鼠标右键按下响应
    protected onMouseRightDownHandler(event: cc.Event.EventMouse): void { };
    //鼠标右键放开响应
    protected onMouseRightUpHandler(event: cc.Event.EventMouse): void { };
    //鼠标右键点击响应
    protected onMouseRightClickHandler(event: cc.Event.EventMouse): void { };
    //鼠标右键拖拽响应
    protected onMouseRightDragHandler(event: cc.Event.EventMouse): void { };
    //鼠标滚轮按下响应
    protected onMouseMidDownHandler(event: cc.Event.EventMouse): void { };
    //鼠标滚轮放开响应
    protected onMouseMidUpHandler(event: cc.Event.EventMouse): void { };
    //鼠标滚轮点击响应
    protected onMouseMidClickHandler(event: cc.Event.EventMouse): void { };
    //鼠标滚轮拖拽响应
    protected onMouseMidDragHandler(event: cc.Event.EventMouse): void { };

    //键盘按下
    protected onKeyDownHandler(keyCode: number): void { };
    //键盘弹起
    protected onKeyUpHandler(keyCode: number): void { };

    //更新鼠标所在的地块位置
    protected onMouseMoveIsoPositionHandler(col: number, row: number): void { }
}