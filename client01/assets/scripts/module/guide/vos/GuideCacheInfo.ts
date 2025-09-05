/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-28 17:34:54
 */

import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class GuideCacheInfo {
    
    public adventureEventRecord : List<number>;

    public constructor() {
        this.adventureEventRecord = new List<number>();
    }
}