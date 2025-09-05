import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { MathUtils } from "../../../core/utils/MathUtils";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";

import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView377 } from "../view/ActView377";

@RegisterActConfig(EActivityType_Activity_Enum.MergeServerJarCenter)
export class ActConfig375 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.MergeServerJarCenter;
    view = ActView377;

    moduleInfo = {


        noticeFunc: (code: number) => {

            let a = ActivityElementLO.get(code)
            if (a && a.element) {
                //377数据来源于376
                let useCode = JSON.parse(a.element);
                let useData = ActivityModule.Ins.getData(useCode)
                let useConfig = ActivityModule.Ins.getInfo(code)
                if (useData && useConfig) {
                    let score = useData.centerScore ?? 0;
                    let flage = useData?.centerRwd ?? 0;
                    let rewards = useConfig.config[0];


                    for (let i = 0; i < rewards.length; ++i) {
                        let info = rewards[i];
                        if (info[1] <= score && !(flage & Math.pow(2, info[0] - 1))) {
                            return true;
                        }
                    }

                }
            }
            return false;
        },
    }


}