/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 17:33:17
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 17:33:28
 */

import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView6017 } from "../view/lantern/ActView6017";


@RegisterActConfig(EActivityType_Activity_Enum.Activity6017)
export class ActConfig6017 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Activity6017
    view = ActView6017


    moduleInfo = {

        noticeFunc: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) {
                return false
            }
            return data.times > 0
        },


    }

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        if (code == EActivityType_Activity_Enum.Activity6017) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_LANTERN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
    }
}