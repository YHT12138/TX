import { List } from "../../../../extension/basecore/List";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { MapEditorModule } from "../MapEditorModule";
import { PreviewMapTile } from "../tiles/PreviewMapTile";
import { MapEditorEventType } from "../types/MapEditorEventType";
import { MapEditorTouchType } from "../types/MapEditorTouchType";
import { MapEditorBasePreviewTouchHandler } from "./MapEditorBasePreviewTouchHandler";

/**
 * @description: 地编路径模式下的输入处理器
 * @author: Zeros
 */
export abstract class MapEditorRectTouchHandler extends MapEditorBasePreviewTouchHandler {

    //临时填充地块
    private _tempPreviewTiles: List<PreviewMapTile> = new List<PreviewMapTile>();
    //填充矩形
    protected _rect: cc.Rect;
    //记录鼠标移动时位置
    private _lastMoveOffsetPos: cc.Vec2 = cc.Vec2.ZERO;

    public constructor(type: MapEditorTouchType) {
        super(type);
    }

    protected onMouseLeftClickHandler(event: cc.Event.EventMouse) {
        this.onfillEndHandler();
        this.clearPreviewPath();
        super.onMouseLeftClickHandler(event);
    }

    /**
     * @description: 鼠标移动
     * @param {cc} event
     */
    protected onMouseMoveHandler(event: cc.Event.EventMouse) {
        let mousePos = event.getLocation();
        this._map.getCubeCoordinateByWorldPos
        let [col, row] = this._map.getOffsetCoordinateByWorldPos(mousePos.x, mousePos.y);

        if (this._isLeftDown) {
            //按住左键填充
            this.checkUpdateFillPreview(cc.v2(col, row));
        }

        super.onMouseMoveHandler(event);
    }

    /**
     * @description: 鼠标左键放开
     * @param {cc} event
     */
    protected onMouseLeftDragEndHandler(event: cc.Event.EventMouse) {
        this.onfillEndHandler();
        this.clearPreviewPath();

        super.onMouseLeftDragEndHandler(event);
    }

    /**
     * @description: 鼠标右键放开
     * @param {cc} event
     */
    protected onMouseRightUpHandler(event: cc.Event.EventMouse) {
        //取消建造
        MapEditorModule.Ins.dispatchEvent(MapEditorEventType.CancelSelect);
        this._map.changeBursh(null);
    }

    private checkUpdateFillPreview(offsetPos: cc.Vec2) {
        if (this._lastMoveOffsetPos.equals(offsetPos))
            return;

        this._lastMoveOffsetPos = offsetPos;
        let [col, row] = this._map.getOffsetCoordinateByWorldPos(this._leftDownPosition.x, this._leftDownPosition.y);
        this.fillPreviewPath(cc.v2(col, row), offsetPos);
    }

    public exitHandler() {
        this.resetPosition(this._lastMoveOffsetPos);
        this.clearPreviewPath();

        super.exitHandler();
    }

    /**
     * @description: 填充路径
     * @param {cc} startOffsetPos
     * @param {cc} endOffsetPos
     * @return {*}
     */
    private fillPreviewPath(startOffsetPos: cc.Vec2, endOffsetPos: cc.Vec2) {
        this.clearPreviewPath();

        this._rect = this.getValidRect(startOffsetPos, endOffsetPos);
        if (this._rect != null) {
            let index = 0;
            for (let x = this._rect.xMin; x <= this._rect.xMax; x++) {
                for (let y = this._rect.yMin; y <= this._rect.yMax; y++) {
                    let tile = this.getTempPreviewTile(index);
                    tile.init(this._map, this.getPreviewTileParent());
                    let tileVo = this._map.getTileVo(x, y, this._brushVo.brushName);
                    tile.updateTileVo(tileVo);
                    tile.active = true;
                    tile.previewColor = this.getPreviewColor();
                    index++;
                }
            }
        }
    }

    /**
     * @description: 获取一个临时的预览显示笔刷
     * @param {number} index
     * @return {*}
     */
    private getTempPreviewTile(index: number): PreviewMapTile {
        if (this._tempPreviewTiles.length <= index) {
            //填充缺少的长度
            let add = index - this._tempPreviewTiles.length + 1;
            for (let i = 0; i < add; i++) {
                //创建一个临时的默认数据
                let newTile = PoolMgr.Ins.impl(PreviewMapTile);
                newTile.init(this._map, this.getPreviewTileParent());

                this._tempPreviewTiles.add(newTile);
            }
        }

        return this._tempPreviewTiles.get(index);
    }

    private clearPreviewPath(isDestroy: boolean = false) {
        if (this._tempPreviewTiles.length > 0) {
            for (let i = 0; i < this._tempPreviewTiles.length; i++) {
                let tile = this._tempPreviewTiles.get(i);
                if (isDestroy) {
                    PoolMgr.Ins.recover(tile);
                } else {
                    tile.active = false;
                }
            }

            if (isDestroy)
                this._tempPreviewTiles.clear();
        }

        this._rect = null;
    }

    /**
     * @description: 获取一个有效矩形
     * @param {cc} startOffsetPosition
     * @param {cc} endOffsetPosition
     */
    private getValidRect(startOffsetPosition: cc.Vec2, endOffsetPosition: cc.Vec2): cc.Rect {
        if (!this._map.checkTileVaild(startOffsetPosition.x, startOffsetPosition.y) || !this._map.checkTileVaild(endOffsetPosition.x, endOffsetPosition.y))
            return null;


        if (cc.Vec2.distance(startOffsetPosition, endOffsetPosition) <= 0)
            return null

        let rect: cc.Rect = new cc.Rect();
        rect.xMin = Math.min(startOffsetPosition.x, endOffsetPosition.x);
        rect.xMax = Math.max(startOffsetPosition.x, endOffsetPosition.x);
        rect.yMin = Math.min(startOffsetPosition.y, endOffsetPosition.y);
        rect.yMax = Math.max(startOffsetPosition.y, endOffsetPosition.y);

        return rect;
    }

    protected abstract onfillEndHandler();

}