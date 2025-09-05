/**
 * @description: 
 * @author: Zeros
 */

import { RefClass } from "../../../extension/basecore/RefDecorator";


@RefClass
export class BattleAIDebugCacheVo {
    public codes : string = "";
    public passID : string = "";
    public rate : number = 1;
    public replay : boolean = false;
    constructor(){
        
    }
}