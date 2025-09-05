import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView2 } from "../view/ActView2";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { Act2DataType, Act2ConfigType } from "../types/ActivityClientEnum";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";

@RegisterActConfig(EActivityType_Activity_Enum.CareerGift)
export class ActConfig2 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CareerGift;
    view = ActView2;

    moduleInfo = {
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act2DataType) => {
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
        isOpen: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.Newfirstrecharge);
            let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.Newfirstrecharge);
            if (!data || !info) return false;
            let buyDt = data.lDt;
            if (!buyDt) return false

            let actualData: Act2DataType = ActivityModule.Ins.getData(code);
            let actualInfo = ActivityModule.Ins.getInfo(code);
            if (!actualData || !actualInfo) return false;
            let targeted = actualData.targeted || [];
            let allConfigs: Act2ConfigType = actualInfo.config;
            return targeted.length < allConfigs.length && buyDt;
        },
    }
}