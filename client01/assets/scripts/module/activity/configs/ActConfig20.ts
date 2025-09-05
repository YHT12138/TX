/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-01 14:28:03
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 21:41:52
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView20 } from "../view/midAutumn/ActView20";

@RegisterActConfig(EActivityType_Activity_Enum.DailyCommonTask)
export class ActConfig20 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DailyCommonTask;
    view = ActView20;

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

    setNoticeTree = (code: number) => {
        if (code == EActivityType_Activity_Enum.DailyCommonTask) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
        else if (code == 2020) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }
}