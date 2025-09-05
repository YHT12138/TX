import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";

import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView7 } from "../view/ActView7";




@RegisterActConfig(EActivityType_Activity_Enum.RechargeTargetDay)
export class ActConfig7 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.RechargeTargetDay
    view = ActView7


    moduleInfo = {
        noticeFunc: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)

            let arrivedDay = data?.day || 0;
            let targetList = data?.targeted || [];

            let find = false
            info.config[1].forEach((value) => {
                if (find) return
                let curDay = value[1];
                let curGiftCode = value[0];
                if (arrivedDay >= curDay && (!targetList.includes(curGiftCode))) find = true
            })



            return find
        }
    }


}


