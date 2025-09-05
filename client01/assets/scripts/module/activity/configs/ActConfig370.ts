import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { TeamType_TeamExpedition_Enum } from "../../../proxy/proto/TeamExpeditionProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { TeamExpeditionModule } from "../../TeamExpeditionModule/TeamExpeditionModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView370 } from "../view/teamAct/370/ActView370";


@RegisterActConfig(EActivityType_Activity_Enum.TeamBoss)
export class ActConfig370 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TeamBoss
    view = ActView370


    moduleInfo = {

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                NoticeMgr.Ins.registerCB(NoticeType.TeamBossReward, this.teambossRewardRed, this)
                NoticeMgr.Ins.setChildType(NoticeType.makeActivityType(this.code), [NoticeType.TeamBoss, NoticeType.TeamBossReward]);
            }
            NoticeMgr.Ins.updateNotice(NoticeType.TeamBossReward);
            TeamExpeditionModule.Ins.getProxyData()
            return newData
        },
    };

    private teambossRewardRed() {

        let ret = false;
        let info = TeamExpeditionModule.Ins.getTeamInfo(TeamType_TeamExpedition_Enum.TeamBoss);
        let actInfo = ActivityModule.Ins.getInfo(this.code)
        if (info && actInfo) {
            let targets = info.targeted || new List<number>();
            for (let i = 0; i < actInfo.config.length; i++) {
                let value = actInfo.config[i];
                if (info.sectionId >= value[0] && targets.indexOf(value[0]) < 0) {
                    ret = true;
                    break;
                }
            }
        }

        return ret;
    }

}