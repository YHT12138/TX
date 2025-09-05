/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { WaitBtNodeVo } from "../../data/action/WaitBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class WaitBtNodeParser extends ActionBtNodeParser<WaitBtNodeVo>
{
    public doActionOnce(){};
} 