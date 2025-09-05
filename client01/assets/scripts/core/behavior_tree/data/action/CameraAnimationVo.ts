

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

const { ccclass, property } = cc._decorator;

/**
 * @description: 
 * @author: Zeros
 */

@RefClass
export class CameraAnimationVo extends BaseActionBtNodeVo
{
    public animationName: string = "";
}