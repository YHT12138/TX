/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-10 15:21:52
 * @LastEditors: yf
 * @LastEditTime: 2023-01-10 15:22:06
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView41 } from "../view/ActView41";


/**
 *  限购礼包
 * 期限礼包, code = 6
    [[礼包code, 商品id(0为免费), 奖励, 购买次数限制, 重置类型(enum.ECycleType)]]
 */

@RegisterActConfig(EActivityType_Activity_Enum.LanternTimeLimitGift)
export class ActConfig41 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LanternTimeLimitGift

    view = ActView41


    moduleInfo = {
        noticeFunc: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            let targetList = data?.giftL || [];

            //默认没有
            let find = false
            info.config.forEach((value) => {
                if (find) return
                let shopCode = value[1]
                if (shopCode == 0) {
                    //有免费的
                    find = true
                    let giftCode = value[0];
                    let maxNum = value[3]
                    //看看免费的有没有被领取掉
                    targetList.forEach((targeted) => {
                        //发现这个被领取，没有找的必要了
                        if (!find) return
                        let targetedNum = targeted.times;
                        let targetedGiftCode = targeted.code
                        if (targetedGiftCode == giftCode && targetedNum >= maxNum) {
                            //找到领取记录，并且领取的数量达到最大领取数了
                            find = false
                        }
                    })
                }
            })
            return find
        }
    }


    setNoticeTree = (code: number) => {
		//端午节的
        if (code == 1041) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }


}