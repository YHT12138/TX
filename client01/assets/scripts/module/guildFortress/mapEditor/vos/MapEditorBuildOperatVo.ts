import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { MapEditorBaseOperatVo } from "./MapEditorBaseOperatVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class MapEditorBuildOperatVo extends MapEditorBaseOperatVo {
    public brush: string;
}