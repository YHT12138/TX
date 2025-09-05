import { VipLO } from "../../../config/VipLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView94 } from "../view/ActView94";


@RegisterActConfig(EActivityType_Activity_Enum.VipPrivilege)
export class ActConfig94 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.VipPrivilege
    view = ActView94

    moduleInfo = {
        noticeFunc: (code: number) => {
            let curLevel = PlayerModule.Ins.playerVip.vipLevel;
            let vipGiftGot = PlayerModule.Ins.playerVip.vipGiftGot;
            let totalNum = VipLO.store.length - 1;
            for (let i = 0; i < totalNum; i++) {
                if(!vipGiftGot[i] && i <= curLevel){
                    return true;
                }
            }
            return false
        }
    }
}