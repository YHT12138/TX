import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView123 } from "../view/ActVIew123";

@RegisterActConfig(EActivityType_Activity_Enum.ExperienceWarOrder2)
export class ActConfig124 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.ExperienceWarOrder;
    code = EActivityType_Activity_Enum.ExperienceWarOrder2;
    view = ActView123
}