/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { CameraAnimationVo } from "../../data/action/CameraAnimationVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class CameraAnimationBtNodeParser extends ActionBtNodeParser<CameraAnimationVo>
{
    public doActionOnce(){
        this.blackboard?.playCameraAnimation(this._data.animationName)
    };
} 