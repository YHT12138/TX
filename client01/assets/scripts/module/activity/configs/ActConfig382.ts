import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { AbattoirMainView } from "../../abattoir/AbattoirMainView";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";

@RegisterActConfig(EActivityType_Activity_Enum.Abattoir)
export class ActConfig382 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Abattoir;
    view = AbattoirMainView;

    setNoticeTree(code: EActivityType_Activity_Enum) {
        NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], NoticeType.Abattoir);
    };
}