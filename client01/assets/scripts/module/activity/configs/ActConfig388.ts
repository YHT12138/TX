import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActViewZCM } from "../view/ActViewZCM";

@RegisterActConfig(EActivityType_Activity_Enum.LuckyCat)
export class ActConfig388 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LuckyCat;
    view = ActViewZCM;

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            return true//ActivityModule.Ins.isOpen(code);
        },
        noticeFunc: (code: EActivityType_Activity_Enum) => {      
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);

            let bol = info.config[data.drawIndex][0]

            return bol <= (PlayerModule.Ins.playerVip.vipLevel || 0);
        }
    }
}