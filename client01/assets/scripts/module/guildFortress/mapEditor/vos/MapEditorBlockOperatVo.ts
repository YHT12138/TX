import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { MapEditorBaseOperatVo } from "./MapEditorBaseOperatVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class MapEditorBlockOperatVo extends MapEditorBaseOperatVo {
    public isBlock: boolean;
}