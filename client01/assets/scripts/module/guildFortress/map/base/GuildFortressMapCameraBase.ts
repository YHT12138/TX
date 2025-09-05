/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: gvg地图相机基类
 */

import { Mathf } from "../../../../extension/basecore/Mathf";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { Listener } from "../../../../extension/eventListener/Listener";
import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { GuildFortressCameraEventType } from "../types/GuildFortressCameraEventType";
import { GuildFortressMapBase } from "./GuildFortressMapBase";

@RefClass
export class GuildFortressMapCameraBase extends Listener<GuildFortressCameraEventType, GuildFortressMapCameraBase> implements ILateUpdate {
    /**地图对象 */
    private _map: GuildFortressMapBase;
    /**相机最小缩放 */
    private _minZoom: number = 1;
    /**相机最大缩放 */
    private _maxZoom: number = 1;
    /**相机在屏幕坐标系下的边缘范围 */
    private _screenLimitRect: cc.Rect = new cc.Rect();
    /**相机的移动限制范围 */
    private _posLimitRect: cc.Rect = new cc.Rect();
    /**当前相机的显示区域 */
    private _showMapRect: cc.Rect = new cc.Rect();
    /**锁定相机 */
    private _lock: boolean = false;
    /**开始缩放时的值 */
    private _startZoom: number;
    /**结束缩放的值 */
    private _toZoom: number;
    /**开始移动的位置 */
    private _startPosition: cc.Vec3 = cc.Vec3.ZERO;
    /**结束移动的位置 */
    private _toPosition: cc.Vec3 = cc.Vec3.ZERO;
    /**地图显示外扩范围 */
    private _expand: number = 0;
    /**限制相机移动范围 */
    private _moveLimit: boolean = true;
    /**缓动函数 */
    private _easeFun: (p: number) => number;
    /**移动动画经过时长 */
    private _curMoveTime: number = 0;
    /**缩放动画经过时长 */
    private _curZoomTime: number = 0;
    /**缩放速度 */
    private _zoomTime: number = 0.6;
    /**移动速度 */
    private _moveTime: number = 0.6;
    /**默认的缩放移动速度 */
    private _defaultSpeedTime: number = 0.6;

    /**屏幕宽度的一半 */
    private _halfScreenWidth: number = 0;
    /**屏幕宽度的一半 */
    private _halfScreenHeight: number = 0;

    private _tempV3Pos: cc.Vec3 = cc.Vec3.ZERO;
    private _tempV2Pos: cc.Vec2 = cc.Vec2.ZERO;


    public init(map: GuildFortressMapBase): void {
        this._map = map;

        // 这里手动模拟一个简单的相机，不使用cocos的摄像机分layer渲染，否则节点层级很难处理
        this._screenLimitRect.xMin = this._screenLimitRect.yMin = this._posLimitRect.xMin = this._posLimitRect.yMin = 0;
        this._screenLimitRect.xMax = this._screenLimitRect.yMax = this._posLimitRect.xMax = this._posLimitRect.yMax = 0;
        this._halfScreenWidth = this._halfScreenHeight = 0;
        this._showMapRect.xMin = this._showMapRect.yMin = this._showMapRect.xMax = this._showMapRect.yMax = 0;
        this._minZoom = this._maxZoom = 1;
    }

    /**设置地图外扩范围 */
    public setExpand(expand: number): void {
        this._expand = expand;
        this._calculateScaleLimit();
    }

    /**设置摄像机在屏幕坐标系下的边缘范围 */
    public setScreenEdgeRect(xMin: number, xMax: number, yMin: number, yMax: number): void {
        this._screenLimitRect.xMin = xMin;
        this._screenLimitRect.xMax = xMax;
        this._screenLimitRect.yMin = yMin;
        this._screenLimitRect.yMax = yMax;
        this._halfScreenWidth = this._screenLimitRect.width / 2;
        this._halfScreenHeight = this._screenLimitRect.height / 2;
        this._calculateScaleLimit();
        this._calculateShowMapRect();
    }

    /**计算缩放后的移动限制范围 */
    private _calculateScaleLimit(): void {
        let mapRoot = this._map.root;
        if (this._moveLimit) {
            let expandDis = this._expand;
            let zoom = mapRoot.scale;
            // todo：地图父节点位置不为原点时会偏移

            let halfMapWidth = mapRoot.width * zoom / 2 + expandDis;
            let halfScreenLimitWidth = this._halfScreenWidth;
            let mapWidthLessThanLimit = halfMapWidth < halfScreenLimitWidth;
            if (mapWidthLessThanLimit) {
                // 地图宽度小于限制时强制定位到0
                this._posLimitRect.xMin = this._posLimitRect.xMax = 0;
            } else {
                this._posLimitRect.xMin = -halfMapWidth + halfScreenLimitWidth;
                this._posLimitRect.xMax = halfMapWidth - halfScreenLimitWidth;
            }

            let halfMapHeight = mapRoot.height * zoom / 2 + expandDis;
            let halfScreenLimitHeight = this._halfScreenHeight;
            let mapHeightLessThanLimit = halfMapHeight < halfScreenLimitHeight;
            if (mapHeightLessThanLimit) {
                // 地图高度小于限制时强制定位到0
                this._posLimitRect.yMin = this._posLimitRect.yMax = 0;
            } else {
                this._posLimitRect.yMin = -halfMapHeight + halfScreenLimitHeight;
                this._posLimitRect.yMax = halfMapHeight - halfScreenLimitHeight;
            }
        }
    }

    /**计算相机显示范围 */
    private _calculateShowMapRect(): void {
        let mapRoot = this._map.root;
        let zoom = mapRoot.scale;
        let expand = 100 * zoom;
        let screenLimitRect = this._screenLimitRect;

        let minWorldPos = cc.v2(screenLimitRect.xMin - expand, screenLimitRect.yMin - expand);
        let maxWorldPos = cc.v2(screenLimitRect.xMax + expand, screenLimitRect.yMax + expand);
        let [minCol, minRow] = this._map.getOffsetCoordinateByWorldPos(minWorldPos.x, minWorldPos.y);
        let [maxCol, maxRow] = this._map.getOffsetCoordinateByWorldPos(maxWorldPos.x, maxWorldPos.y);

        if (this._showMapRect.xMin != minCol || this._showMapRect.yMin != minRow ||
            this._showMapRect.xMax != maxCol || this._showMapRect.yMax != maxRow) {
                this._showMapRect.xMin = minCol;
                this._showMapRect.yMin = minRow;
                this._showMapRect.xMax = maxCol;
                this._showMapRect.yMax = maxRow;
                this.dispatchEvent(GuildFortressCameraEventType.CameraShowRectUpdate);
        }
    }

    /**设置缩放范围 */
    public setZoomRange(min: number, max: number): void {
        this._minZoom = Math.max(0, min);
        this._maxZoom = max;
    }

    /**设置摄像机缩放 */
    public setZoom(zoom: number): void {
        if (this.lock) return;
        this.stopTransition();

        let toRoom = this._getLimitZoom(zoom);
        if (this._toZoom != toRoom) {
            this._toZoom = toRoom;
            this._map.root.scale = this._toZoom;
            this._calculateScaleLimit();
            this._calculateShowMapRect();
            this.dispatchEvent(GuildFortressCameraEventType.CameraScale);
        }
    }

    private _getLimitZoom(zoom: number): number {
        return Mathf.clamp(zoom, this._minZoom, this._maxZoom);
    }

    /**设置摄像机在地图root父节点下的位置 */
    public setPosition(localX: number, localY: number): void {
        if (this.lock) return;
        this.stopTransition();

        this.getLimitPos(localX, localY, this._tempV2Pos);
        let mapRoot = this._map.root;
        if (mapRoot.x != this._tempV2Pos.x || mapRoot.y != this._tempV2Pos.y) {
            mapRoot.setPosition(this._tempV2Pos);
            this._toPosition.x = this._tempV2Pos.x;
            this._toPosition.y = this._tempV2Pos.y;
            this._calculateShowMapRect();
            this.dispatchEvent(GuildFortressCameraEventType.CameraMove);
        }
    }

    private getLimitPos(localX: number, localY: number, out: cc.Vec2): void {
        if (this._moveLimit) {
            out.x = Mathf.clamp(localX, this._posLimitRect.xMin, this._posLimitRect.xMax);
            out.y = Mathf.clamp(localY, this._posLimitRect.yMin, this._posLimitRect.yMax);
        } else {
            out.x = localX;
            out.y = localY;
        }
    }

    /**移动摄像机 */
    public addPosition(addX: number, addY: number): void {
        if (this._lock) return;

        this.setPosition(this._toPosition.x + addX, this._toPosition.y + addY);
    }

    /**缩放摄像机 */
    public addZoom(addZoom: number): void {
        if (this._lock) return;

        this.setZoom(this._toZoom + addZoom);
    }

    /**动画过度 */
    public transitionTo(x: number, y: number, zoom: number, moveTime: number = 0, zoomTime: number = 0): void {
        if (this._lock) return;

        this.stopTransition();

        this._startPosition.set(this.positionV3);
        this._toPosition.x = x;
        this._toPosition.y = y;
        this._startZoom = this.zoom;
        this._toZoom = zoom;
        this._moveTime = moveTime != 0 ? moveTime : this._defaultSpeedTime;
        this._zoomTime = zoomTime != 0 ? zoomTime : this._defaultSpeedTime;

        this._easeFun = EaseUtils.GetEaseFun(EaseType.OutCirc);
        this._curMoveTime = 0;
        this._curZoomTime = 0;

        UpdateMgr.Ins.addLateUpdateHandler(this);
    }

    /**使用动画模式移动 */
    public transitionPositionTo(localX: number, localY: number, time: number = 0): void {
        this.transitionTo(localX, localY, this.zoom, time);
    }

    /**使用动画模式缩放 */
    public transitionZoomTo(zoom: number, time: number = 0): void {
        this.transitionTo(this.position.x, this.position.y, zoom, time);
    }

    /**使用动画模式移动 */
    public transitionPositionAddTo(addX: number, addY: number, time: number = 0): void {
        let position = this.position;
        this.transitionPositionTo(position.x + addX, position.y + addY, time);
    }

    /**使用动画模式缩放 */
    public transitionZoomAddTo(addZoom: number, time: number = 0): void {
        let zoom = this.zoom;
        this.transitionZoomTo(zoom + addZoom, time);
    }

    /**停止动画过渡 */
    public stopTransition(): void {
        if (!this.isTransition) return;

        this._easeFun = null;
        UpdateMgr.Ins.removeLateUpdateHandler(this);
    }

    public onLateUpdate(deltaTime: number): void {
        this._curMoveTime += deltaTime;
        this._curZoomTime += deltaTime;

        let mapRoot = this._map.root;
        let zoomRate = this._easeFun(Mathf.clamp(this._curZoomTime / this._zoomTime, 0, 1));
        let toZoom = Mathf.lerp(this._startZoom, this._toZoom, zoomRate);
        let limitZoom = this._getLimitZoom(toZoom);
        if (mapRoot.scale != limitZoom) {
            mapRoot.scale = limitZoom;
            this._calculateScaleLimit();
            this._calculateShowMapRect();
            this.dispatchEvent(GuildFortressCameraEventType.CameraScale);
        }

        let moveRate = this._easeFun(Mathf.clamp(this._curMoveTime / this._moveTime, 0, 1));
        this._tempV3Pos = Mathf.lerpVec3(this._startPosition, this._toPosition, moveRate, this._tempV3Pos);
        this.getLimitPos(this._tempV3Pos.x, this._tempV3Pos.y, this._tempV2Pos);
        if (mapRoot.x != this._tempV2Pos.x || mapRoot.y != this._tempV2Pos.y) {
            mapRoot.setPosition(this._tempV2Pos);
            this._calculateShowMapRect();
            this.dispatchEvent(GuildFortressCameraEventType.CameraMove);
        }

        if (moveRate >= 1 && zoomRate >= 1) {
            this.stopTransition();
        }
    }

    public clear(): void {
        this.clearListeners();

        this._map = null;
        this._expand = 0;
        this._lock = false;
        this._moveLimit = true;
        this._easeFun = null;
        this._curMoveTime = 0;
        this._curZoomTime = 0;

        UpdateMgr.Ins.removeLateUpdateHandler(this);
    }


    /**锁定相机 */
    public set lock(value: boolean) {
        if (value != this._lock) {
            this._lock = value;
        }
    }
    public get lock(): boolean {
        return this._lock;
    }

    /**相机位置v2 */
    public get position(): cc.Vec2 {
        return cc.v2(this._toPosition.x, this._toPosition.y);
    }

    /**相机位置v3 */
    public get positionV3(): cc.Vec3 {
        return this._toPosition;
    }

    /**相机缩放 */
    public get zoom(): number {
        return this._toZoom;
    }

    /**限制相机移动 */
    public set moveLimit(value: boolean) {
        if (value != this._moveLimit) {
            this._moveLimit = value;
        }
    }
    public get moveLimit(): boolean {
        return this._moveLimit;
    }

    public get screenLimitRect(): cc.Rect {
        return this._screenLimitRect;
    }

    public get showMapRect(): cc.Rect {
        return this._showMapRect;
    }

    public get isTransition(): boolean {
        return this._easeFun != null;
    }
}