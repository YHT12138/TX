/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 18:16:41
 * @LastEditors: yf
 * @LastEditTime: 2023-01-10 10:59:46
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView43 } from "../view/lantern/ActView43";

@RegisterActConfig(EActivityType_Activity_Enum.LanternFestivalEnvoy)
export class ActConfig43 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LanternFestivalEnvoy
    view = ActView43;
    typeCode = EActivityType_Activity_Enum.FestivalEnvoy


    setNoticeTree = (code: number) => {
        //端午节的
        if (code == 1043) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
        else if (code == 2043) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }

    }

}