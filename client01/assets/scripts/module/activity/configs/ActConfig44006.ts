

import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView44006 } from "../view/44006/ActView44006";


@RegisterActConfig(EActivityType_Activity_Enum.VoidHeroDermaSell)
export class ActConfig44006 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.VoidHeroDermaSell;
    view = ActView44006;

}