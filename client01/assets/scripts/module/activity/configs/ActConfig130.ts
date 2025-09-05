import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView130 } from "../view/ActView130";


@RegisterActConfig(EActivityType_Activity_Enum.WishGifts)
export class ActConfig85 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.WishGifts
    view = ActView130

    moduleInfo = {
        noticeFunc(code: number) {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let config = info.config
            //    [礼包配置, 累冲配置]
            //     礼包配置: [[code, 商品id, 奖励, 可购买次数]]          
            //     累冲配置: [[累冲金额, 奖励]]

            let amount = data.amount
            let rechargeTargeted = data.rechargeTargeted || []
            if (!rechargeTargeted[0]) rechargeTargeted = []
            for (let index in config[1]) {
                let item = config[1][index]
                let needRechargeAmount = item[0]
                let status = REWARD_STATUS.UNAVAILABLE
                if (rechargeTargeted.indexOf(needRechargeAmount) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                } else if (amount >= needRechargeAmount) {
                    status = REWARD_STATUS.AVAILABLE
                }
                if (status == REWARD_STATUS.AVAILABLE) return true
            }

            return false
        }
    }
}