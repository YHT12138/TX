/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 15:32:33
 * @LastEditors: yf
 * @LastEditTime: 2023-01-12 16:36:28
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView1018 } from "../view/ActView1018";
import { ActConfig18 } from "./ActConfig18";


@RegisterActConfig(EActivityType_Activity_Enum.TangYuanEating)
export class ActConfig1018 extends ActConfig18 {
    code = EActivityType_Activity_Enum.TangYuanEating
    view = ActView1018

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        if (code == EActivityType_Activity_Enum.TangYuanEating) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_LANTERN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
    }


}