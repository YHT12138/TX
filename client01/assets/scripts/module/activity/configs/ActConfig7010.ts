/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-01 14:28:03
 * @LastEditors: yf
 * @LastEditTime: 2022-09-05 15:46:00
 */
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView7010 } from "../view/ActView7010";

@RegisterActConfig(EActivityType_Activity_Enum.FlashCapsuleHigh7010)
export class ActConfig7010 implements ActivityConfigInterface {
    private _codeArrBeforeDataUpdate: List<number> = new List<number>();

    code = EActivityType_Activity_Enum.FlashCapsuleHigh7010;
    view = ActView7010;

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        if (code == EActivityType_Activity_Enum.FlashCapsuleHigh7010) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
    }
    typeCode = EActivityType_Activity_Enum.FlashCapsuleHigh
}