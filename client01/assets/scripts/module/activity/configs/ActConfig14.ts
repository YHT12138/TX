import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView14 } from "../view/ActView14";


@RegisterActConfig(EActivityType_Activity_Enum.Redeem)
export class ActConfig14 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Redeem
    view = ActView14

    moduleInfo = {

    }
}