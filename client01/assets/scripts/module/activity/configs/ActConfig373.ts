import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView373 } from "../view/373/ActView373";
import { ActView372 } from "../view/teamAct/372/ActView372";


@RegisterActConfig(EActivityType_Activity_Enum.PersonalRecharge)
export class ActConfig373 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.PersonalRecharge
    view = ActView373
    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            let data = ActivityModule.Ins.getData(code);
            if (!info || !data) return false;

            let targeted = data.tasks;
            let targetLength = Object.keys(targeted).length;
            if (targetLength == 0) {
                targeted = [];
            }

            let findInfoByCode: {} = {};
            for (let j = 0; j < targeted.length; j++) {
                let temp = targeted[j];
                findInfoByCode[temp.code] = temp;
            }

            let config = info.config[0];

            for (let i = 0; i < config.length; i++) {
                let configItem = config[i];
                let dataItem = findInfoByCode[configItem[0]] ?? null;
                let targetNum = configItem[2][0];
                if (dataItem && dataItem.key >= targetNum && !dataItem.targeted) {
                    return true
                }
            }

            //顶部领取
            let hGrade = data.score ?? 0
            let scoreRewardFlag = data.scoreRewardFlag ?? 0

            for (let i = 0; i < info.config[1].length; i++) {
                let value = info.config[1][i];
                let target = value[1]

                let id = value[0]
                if (target <= hGrade) {
                    //判断是否领取过
                    if (!(scoreRewardFlag & Math.pow(2, id))) return true
                }
            }

            return false

        }
    }





}