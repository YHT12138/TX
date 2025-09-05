import { EditorMap } from "../EditorMap";
import { MapEditorGroundOperatVo } from "../vos/MapEditorGroundOperatVo";
import { MapEditorBaseOperatParser } from "./MapEditorBaseOperatParser";

/**
 * @description: 
 * @author: Zeros
 */
export class MapEditorGroundOperatParser extends MapEditorBaseOperatParser<MapEditorGroundOperatVo> {

    /**
     * @description: 撤销
     */
    public undo(map: EditorMap, vo: MapEditorGroundOperatVo) {
        map.updateGroundInfo(vo.x, vo.y, vo.lastBrush, true);
    }

    /**
    * @description: 重做
    */
    public redo(map: EditorMap, vo: MapEditorGroundOperatVo) {
        map.updateGroundInfo(vo.x, vo.y, vo.brush, true);
    }
}