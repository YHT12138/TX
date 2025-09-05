import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act341DataType } from "../types/ActivityClientEnum";
import { ActView341 } from "../view/ActView341";

@RegisterActConfig(EActivityType_Activity_Enum.SmallGift)
export class ActConfig341 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SmallGift;
    view = ActView341;

    moduleInfo = {
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act341DataType) => {
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
    };
}