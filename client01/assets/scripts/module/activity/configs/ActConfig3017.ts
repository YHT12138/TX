
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3017 } from "../view/3017/ActView3017";

@RegisterActConfig(EActivityType_Activity_Enum.FootballShot)
export class ActConfig3017 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FairyFlying;
    code = EActivityType_Activity_Enum.FootballShot;
    view = ActView3017;

}