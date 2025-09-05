import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act10ConfigType, Act10DataType } from "../types/ActivityClientEnum";
import { ActView12 } from "../view/ActView12";

@RegisterActConfig(EActivityType_Activity_Enum.SevenLoginDay)
export class ActConfig12 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SevenLoginDay;
    view = ActView12;

    moduleInfo = {
        noticeFunc: (code: EActivityType_Activity_Enum) => {
            return this._checkCanGet(code);
        },
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: Act10DataType, newData: Act10DataType) => {
            if (!oldData) {
                // 登录或游戏中活动新开
                if (this._checkCanGet(code, newData)) {
                    ActivityModule.Ins.openViewByCode(code);
                }
            }
            return newData;
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act10DataType) => {
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
    };

    private _checkCanGet(code: EActivityType_Activity_Enum, data?: Act10DataType): boolean {
        let config: Act10ConfigType = ActivityModule.Ins.getInfo(code)?.config;
        if (!data) data = ActivityModule.Ins.getData(code);
        if (!config || !data) return false;

        let tasks = data.tasks || [];
        if (Object.keys(tasks).length === 0) {
            tasks = [];
        }
        let cfgs = config[1];
        for (let cfg of cfgs) {
            let id = cfg[0];
            let day = cfg[1][0];
            if (tasks.findIndex((task) => task.code == id && !task.targeted && task.key >= day) !== -1) {
                return true;
            }
        }
        return false;
    }
}