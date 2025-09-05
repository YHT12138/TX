import { EditorMap } from "../EditorMap";
import { MapEditorBuildOperatVo } from "../vos/MapEditorBuildOperatVo";
import { MapEditorBaseOperatParser } from "./MapEditorBaseOperatParser";

/**
 * @description: 删除建筑操作
 * @author: Zeros
 */
export class MapEditorRemoveBuildOperatParser extends MapEditorBaseOperatParser<MapEditorBuildOperatVo> {

    /**
     * @description: 撤销
     */
    public undo(map: EditorMap, vo: MapEditorBuildOperatVo) {
        let brushVo = map.getBrushVo(vo.brush);
        if (brushVo == null)
            return;

        map.addBuild(vo.x, vo.y, brushVo, true);
    }

    /**
    * @description: 重做
    */
    public redo(map: EditorMap, vo: MapEditorBuildOperatVo) {
        let brushVo = map.getBrushVo(vo.brush);
        if (brushVo == null)
            return;

        map.removeBuild(vo.x, vo.y, true);
    }
}