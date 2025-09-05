import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { TeamExpeditionModule } from "../../TeamExpeditionModule/TeamExpeditionModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView371 } from "../view/teamAct/371/ActView371";


@RegisterActConfig(EActivityType_Activity_Enum.TeamRecharge)
export class ActConfig371 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TeamRecharge
    view = ActView371


    moduleInfo = {
        noticeFunc: (code: number) => {

            return NoticeMgr.Ins.isNoticeShow(NoticeType.TeamReachStandard)
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                NoticeMgr.Ins.setChildType(NoticeType.makeActivityType(this.code), NoticeType.TeamReachStandard)
            }
            TeamExpeditionModule.Ins.getProxyData()

            return newData
        },
        onPassDay: (code: number) => {
            
        },



    }


}