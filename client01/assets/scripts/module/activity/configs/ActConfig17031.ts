
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView7006 } from "../view/ActView7006";
import { ActView17031 } from "../view/dragonBoatFestival/ActView17031";

@RegisterActConfig(17031)
export class ActConfig17031 implements ActivityConfigInterface {
    code = 17031
    view = ActView17031;

    typeCode = EActivityType_Activity_Enum.WeekCard



    setNoticeTree = (code: number) => {
        //端午节的
        if (code == 17031) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }


}