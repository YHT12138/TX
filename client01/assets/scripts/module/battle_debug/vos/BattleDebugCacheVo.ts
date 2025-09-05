/**
 * @description: 
 * @author: Zeros
 */

import { RefClass } from "../../../extension/basecore/RefDecorator";


@RefClass
export class BattleDebugCacheVo {
    public player : string = "";
    public enemy : string = "";
    public dermaCode: string = "";
    public skillID : string = "";
    public rate : number = 1;
    public replay : boolean = false;
    constructor(){
        
    }
}