import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { GuildFortressMapBaseTileBrushVo } from "../../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { GuildFortressMapBaseTileVo } from "../../map/base/vos/GuildFortressMapBaseTileVo";
import { PreviewMapTile } from "../tiles/PreviewMapTile";
import { BaseMapEditorTouchHandler } from "./BaseMapEditorTouchHandler";

/**
 * @description: 地编地表模式下的输入处理器
 * @author: Zeros
 */
export abstract class MapEditorBasePreviewTouchHandler extends BaseMapEditorTouchHandler {
    protected _brushVo: GuildFortressMapBaseTileBrushVo;
    protected _tileVo: GuildFortressMapBaseTileVo;

    protected _previewTile: PreviewMapTile;


    protected onMouseMoveIsoPositionHandler(col: number, row: number): void {
        super.onMouseMoveIsoPositionHandler(col, row);

        this.updatePreviewTileIsoPosition(col, row);
    }

    public exitHandler(): void {
        this._brushVo = null;
        this._tileVo = null;

        if (this._previewTile != null) {
            PoolMgr.Ins.recover(this._previewTile)
            this._previewTile = null;
        }


        super.exitHandler();
    }

    /**
     * @description: 更细画笔数据
     * @param {TileBrushVo} brushVo
     */
    public updateBrush(brushVo: GuildFortressMapBaseTileBrushVo): void {
        this._brushVo = brushVo;
        if (this._previewTile == null) {
            this._previewTile = PoolMgr.Ins.impl(PreviewMapTile);
        }
        if (this._tileVo == null) {
            this._tileVo = new GuildFortressMapBaseTileVo();
            this._tileVo.q = this._tileVo.r = this._tileVo.s = 0;
        }
        this._tileVo.brushName = brushVo.brushName;

        this._previewTile.init(this._map, this.getPreviewTileParent());
        this._previewTile.updateTileVo(this._tileVo);
        this._previewTile.previewColor = this.getPreviewColor();
    }

    protected updatePreviewTileIsoPosition(col: number, row: number): void {
        this._previewTile.setPosition(col, row);
    }

    protected abstract getPreviewTileParent(): cc.Node;

    protected abstract getPreviewColor(): cc.Color;
}