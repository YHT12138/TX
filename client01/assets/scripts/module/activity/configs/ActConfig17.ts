
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { FlyMoonView } from "../view/flyMoon/flyMoonView";


@RegisterActConfig(EActivityType_Activity_Enum.FairyFlying)
export class ActConfig17 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.FairyFlying
    view = FlyMoonView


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
        if (code == EActivityType_Activity_Enum.FairyFlying) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.ALL_ACTIVITY[code])
        }
    }
}