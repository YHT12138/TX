
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView1071 } from "../view/TowerGame/ActView1071";

@RegisterActConfig(EActivityType_Activity_Enum.Activity1071)
export class ActConfig1071 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.UltimateJump;
    code = EActivityType_Activity_Enum.Activity1071;
    view = ActView1071;
}