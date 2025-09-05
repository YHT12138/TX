import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class PlaySoundBtNodeVo extends BaseActionBtNodeVo
{
    public Sound:string;
}