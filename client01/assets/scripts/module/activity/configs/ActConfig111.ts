import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView111 } from "../view/ActView111";


@RegisterActConfig(EActivityType_Activity_Enum.CommonShopSpecialItem)
export class ActConfig111 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CommonShopSpecialItem
    view = ActView111

    moduleInfo = {

    }
}