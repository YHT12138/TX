/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { CameraShakeBtNodeVo } from "../../data/action/CameraShakeBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class CameraShakeNodeParser extends ActionBtNodeParser<CameraShakeBtNodeVo>
{
    public doActionOnce(){
        this.blackboard?.shakeCamera(this._data.Duration, this._data.Range, this._data.Count, this._data.Decay);
    };
}