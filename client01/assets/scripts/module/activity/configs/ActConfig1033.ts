import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView33 } from "../view/ActView33";


@RegisterActConfig(EActivityType_Activity_Enum.TrialBossOrder)
export class ActConfig33 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.ModuleWarOrder;
    code = EActivityType_Activity_Enum.TrialBossOrder;
    view = ActView33;

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        NoticeMgr.Ins.setChildType(NoticeType.trailBoss, NoticeType.ALL_ACTIVITY[code])
    };
}