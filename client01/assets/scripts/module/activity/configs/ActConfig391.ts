import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView391, isExpired, isBuyed } from "../view/ActView391";

/**
 *  限购礼包 code = 391
 */

@RegisterActConfig(EActivityType_Activity_Enum.PopTimeLimitGift)
export class ActConfig391 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.PopTimeLimitGift;
    view = ActView391;

    moduleInfo = {
        noticeFunc: (code: number) => {
            return true;
        },
        isOpen: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(this.code);
            let info = ActivityModule.Ins.getInfo(this.code);
            if (!info || !info.config) {
                return false;
            }
            if (data && data.giftL && data.giftL.length >= info.config.length) {
                // 是否已全部购买
                return false;
            }
            // 查找是否有可用礼包
            for (let i = 0; i < info.config.length; i++) {
                if (info.config[i][3] == TimerManager.Ins.getServerOpenDays() && !isBuyed(info.config[i][0]) && !isExpired(info.config[i][0])) {
                    return true;
                }
            }
            return false;
        }
    }
}