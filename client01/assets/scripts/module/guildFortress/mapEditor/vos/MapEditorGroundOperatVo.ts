import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { MapEditorBaseOperatVo } from "./MapEditorBaseOperatVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class MapEditorGroundOperatVo extends MapEditorBaseOperatVo {
    public brush: string;

    public lastBrush: string;
}