/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-23 10:21:59
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 14:36:22
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView2016 } from "../view/lantern/ActView2016";
import { ActConfig1016 } from "./ActConfig1016";

@RegisterActConfig(EActivityType_Activity_Enum.LanternNewRole)
export class ActConfig2016 extends ActConfig1016 {
    code = EActivityType_Activity_Enum.LanternNewRole;
    view = ActView2016;

}