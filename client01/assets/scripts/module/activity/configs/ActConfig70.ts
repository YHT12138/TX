import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView70 } from "../view/ActView70";


@RegisterActConfig(EActivityType_Activity_Enum.DiscountGiftBag)
export class ActConfig85 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DiscountGiftBag
    view = ActView70

    moduleInfo = {
        cycle: true,
    }
}