/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-01 14:28:03
 * @LastEditors: yf
 * @LastEditTime: 2022-09-01 14:29:43
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView19 } from "../view/midAutumn/ActView19";

@RegisterActConfig(EActivityType_Activity_Enum.CutDownTrees)
export class ActConfig19 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CutDownTrees;
    view = ActView19;

    moduleInfo = {
      
      
    }
}