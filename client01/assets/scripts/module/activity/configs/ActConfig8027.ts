/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 11:24:42
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 11:41:21
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView8027 } from "../view/newYear/ActView8027";


@RegisterActConfig(EActivityType_Activity_Enum.LanternExtremeBattle)
export class ActConfig8027 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LanternExtremeBattle
    view = ActView8027

}