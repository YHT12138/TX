import { EditorMap } from "../EditorMap";
import { MapEditorBlockOperatVo } from "../vos/MapEditorBlockOperatVo";
import { MapEditorBaseOperatParser } from "./MapEditorBaseOperatParser";

/**
 * @description: 
 * @author: Zeros
 */
export class MapEditorBlockOperatParser extends MapEditorBaseOperatParser<MapEditorBlockOperatVo> {

    /**
     * @description: 撤销
     */
    public undo(map: EditorMap, vo: MapEditorBlockOperatVo) {
        map.updateBlockInfo(vo.x, vo.y, !vo.isBlock, true);
    }

    /**
    * @description: 重做
    */
    public redo(map: EditorMap, vo: MapEditorBlockOperatVo) {
        map.updateBlockInfo(vo.x, vo.y, vo.isBlock, true);
    }
}