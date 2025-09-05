/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-09-01 14:28:03
 * @LastEditors: yf
 * @LastEditTime: 2023-01-06 19:39:56
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView40 } from "../view/midAutumn/ActView40";

@RegisterActConfig(EActivityType_Activity_Enum.DailyCommonTask2)
export class ActConfig40 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DailyCommonTask2;
    view = ActView40;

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

            let config = info.config[1];

            let find = false;
            for (let i = 0; i < config.length; i++) {
                let configItem = config[i];
                let dataItem = findInfoByCode[configItem[0]] ? findInfoByCode[configItem[0]] : null;

                let targetNum = configItem[1][0];
                if (dataItem && (dataItem.key >= targetNum && !dataItem.targeted)) {
                    find = true;
                    break;
                }
            }

            return find;

        },

    };

}