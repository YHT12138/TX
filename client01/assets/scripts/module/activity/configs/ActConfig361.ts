import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act361ConfigType, Act361DataType } from "../types/ActivityClientEnum";
import { ActView361 } from "../view/361/ActView361";

@RegisterActConfig(EActivityType_Activity_Enum.PetReset)
export class ActConfig361 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.PetReset;
    view = ActView361;

    moduleInfo = {
        noticeFunc: (code: EActivityType_Activity_Enum) => {
            let config: Act361ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            let data: Act361DataType = ActivityModule.Ins.getData(code);
            if (!config || !data) return false;

            let maxTimes = config[0];
            let times = data.num ?? 0;

            return times < maxTimes;
        },
    };
}