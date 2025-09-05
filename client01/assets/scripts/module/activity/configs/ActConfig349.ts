
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { FishingMainView } from "../../fishing/view/FishingMainView";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";

@RegisterActConfig(EActivityType_Activity_Enum.FishingActivity)
export class ActConfig347 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.FishingActivity;
    view = FishingMainView;

    setNoticeTree(code: EActivityType_Activity_Enum) {
        NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], NoticeType.Fishing_Entrance);
    };
}