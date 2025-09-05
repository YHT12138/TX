
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView2017 } from "../view/ActView2017";

@RegisterActConfig(EActivityType_Activity_Enum.HitWatermelon)
export class ActConfig2017 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FairyFlying;
    code = EActivityType_Activity_Enum.HitWatermelon;
    view = ActView2017;

}