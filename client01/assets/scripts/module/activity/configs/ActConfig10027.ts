import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView10027 } from "../view/ActView10027";


@RegisterActConfig(EActivityType_Activity_Enum.SchoolStartExtremeBattle)
export class ActConfig10027 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SchoolStartExtremeBattle
    view = ActView10027

    moduleInfo = {
        // getEndDt: (code: number) => {
        //     let dt = 0
        //     let info = ActivityModule.Ins.getInfo(code)
        //     let data = ActivityModule.Ins.getData(code)
        //     if (info && data) {
        //         let startDt = info.startDt
        //         let config = JSON.parse(info.config)
        //         let oneCycleDayCount = config[0]
        //         let curCycle = data.curCycle
        //         dt = startDt + curCycle * oneCycleDayCount * 86400
        //     }
        //     return dt
        // }
    }
}