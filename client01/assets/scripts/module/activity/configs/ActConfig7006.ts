/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-01 14:28:03
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 15:43:43
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView7006 } from "../view/ActView7006";

@RegisterActConfig(EActivityType_Activity_Enum.TimeLimitGift7006)
export class ActConfig7006 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TimeLimitGift7006;
    view = ActView7006;

    typeCode = EActivityType_Activity_Enum.TimeLimitGift
}