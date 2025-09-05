/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 14:32:55
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 14:34:06
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ActView1016 } from "../midAutumn/ActView1016";

@RefClass
export class ActView2016 extends ActView1016 {

    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/lantern/ActView2016";
    }

}