/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-03 14:46:39
 * @LastEditors: yf
 * @LastEditTime: 2021-11-03 14:56:45
 */

import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class FightRestraintPanel extends BasePanel {

    public constructor() {
        super()
        this.skinName = `battle/prefabs/view/fightRestraintPanel`
    }


}