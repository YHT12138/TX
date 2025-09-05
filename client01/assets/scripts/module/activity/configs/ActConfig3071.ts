/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-03-09 14:28:36
 * @LastEditors: yf
 * @LastEditTime: 2023-03-09 18:22:24
 */

import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3071 } from "../view/3071/ActView3071";

@RegisterActConfig(EActivityType_Activity_Enum.BirdieJump)
export class ActConfig3071 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.UltimateJump;
    code = EActivityType_Activity_Enum.BirdieJump;
    view = ActView3071;
}