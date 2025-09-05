import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { MapEditorOperatType } from "../types/MapEditorOperatType";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class MapEditorBaseOperatVo implements IPoolInstance {
    public type: MapEditorOperatType;
    public x: number;
    public y: number;
    public operatIndex: number;

    public impl() {

    }

    public recover() {

    }
}