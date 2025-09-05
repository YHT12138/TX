/*
 * @Author: lmx 
 * @Date: 2023-10-18 14:39:35 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-18 15:00:36
 */


import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView46006 } from "../view/46006/ActView46006";


@RegisterActConfig(EActivityType_Activity_Enum.HeroDermaSell)
export class ActConfig46006 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HeroDermaSell;
    view = ActView46006;

}