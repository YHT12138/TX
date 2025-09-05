
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { QualifyingMainView } from "../../qualifying/views/QualifyingMainView";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";

@RegisterActConfig(EActivityType_Activity_Enum.QualifyingActivity)
export class ActConfig347 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.QualifyingActivity;
    view = QualifyingMainView;

    setNoticeTree(code: EActivityType_Activity_Enum) {
        NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], NoticeType.Qualifying);
    };
}