/**
 * @description: 
 * @author: Zeros
 */
import { MapEditorTouchType } from "../types/MapEditorTouchType";
import { MapEditorRectTouchHandler } from "./MapEditorRectTouchHandler";

export class MapEditorRemoveBlockTouchHandler extends MapEditorRectTouchHandler {

    public constructor(type: MapEditorTouchType) {
        super(type);
    }

    protected getPreviewTileParent(): cc.Node {
        return this._map.previewParent;
    }

    protected onfillEndHandler() {
        this._map.startOperatStep();
        if (this._rect != null) {
            for (let x = this._rect.xMin; x <= this._rect.xMax; x++) {
                for (let y = this._rect.yMin; y <= this._rect.yMax; y++) {
                    this._map.updateBlockInfo(x, y, false);
                }
            }
        } else {
            let offsetPos = this._previewTile.getPosition();
            this._map.updateBlockInfo(offsetPos.x, offsetPos.y, false);
        }
        this._map.endOperatStep();
    }

    protected getPreviewColor(): cc.Color {
        return null;
    }
}