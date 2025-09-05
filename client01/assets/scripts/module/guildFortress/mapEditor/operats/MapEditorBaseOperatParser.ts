import { EditorMap } from "../EditorMap";
import { MapEditorBaseOperatVo } from "../vos/MapEditorBaseOperatVo";

/**
 * @description: 
 * @author: Zeros
 */
export abstract class MapEditorBaseOperatParser<T extends MapEditorBaseOperatVo> {

    /**
     * @description: 撤销
     */
    public abstract undo(map: EditorMap, vo: T): void;

    /**
     * @description: 重做
     */
    public abstract redo(map: EditorMap, vo: T): void;
}