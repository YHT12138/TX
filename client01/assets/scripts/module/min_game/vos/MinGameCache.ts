/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-28 17:34:54
 */

import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class MinGameCache {
    
    public dict : Dictionary<number, number>;

    public constructor() {
        this.dict = new Dictionary<number, number>;
    }
}