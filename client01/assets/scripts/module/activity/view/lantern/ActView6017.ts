/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 17:31:41
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 17:39:50
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { FlyMoonView } from "../flyMoon/flyMoonView";


@RefClass
export class ActView6017 extends FlyMoonView {

    protected actCode = EActivityType_Activity_Enum.Activity6017

    protected bulletIcon1 = 'activity/ui/lantern/entrance/6017/yx_icon_datangyuan'
    protected bulletIcon2 = 'activity/ui/lantern/entrance/6017/yx_icon_datangyuan2'
    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/lantern/ActView6017'
    }


}