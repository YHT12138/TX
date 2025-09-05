import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { ActView369 } from "../view/ActView369";

@RegisterActConfig(EActivityType_Activity_Enum.NewGiftBuy)
export class ActConfig369 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewGiftBuy;
    view = ActView369;

    moduleInfo = {
        noticeFunc: (code: any) => {
            let data = ActivityModule.Ins.getData(code) as {
                giftMap: { time: number, num: number, id: number }[]
            }
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;

            let config = info.config as {
                "t_gift_list": {
                    "costs": number[][], //--购买消耗
                    "id": number,  //-- 礼包id
                    "rewards": number[][],// --礼包物品
                    "reset": number,//--重置规则
                    "limit": number,//--最大购买次数
                    "product_id": number,//--商品id
                }[]
            }

            let giftMap = data.giftMap
            if (!giftMap || !giftMap.length) giftMap = []

            for (let index in config.t_gift_list) {
                let item = config.t_gift_list[index]

                let status = REWARD_STATUS.CANBUY
                let hasBuyCount = 0
                giftMap.forEach(e => {
                    if (e.id == item.id)
                        hasBuyCount = e.num
                })
                if (hasBuyCount >= item.limit) {
                    status = REWARD_STATUS.HASBUY
                }
                if (item.costs && item.costs.length > 0) {
                    continue
                } else if (item.product_id) {
                    continue
                } else {
                    //免费的
                    if (status == REWARD_STATUS.CANBUY)
                        return true
                }
            }


            return false
        },

    }
}