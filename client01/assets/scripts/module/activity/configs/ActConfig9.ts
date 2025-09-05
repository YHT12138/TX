import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView9 } from "../view/ActView9";


@RegisterActConfig(EActivityType_Activity_Enum.MonthCard)
export class ActConfig9 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.MonthCard
    view = ActView9

    moduleInfo = {
        noticeFunc: (code: number) => {
            //拿到数据（四卡有一个可以领取就提醒）
            // let info = ActivityModule.Ins.getInfo(this.code)
            // let data = ActivityModule.Ins.getData(this.code)

            // if (!info || !data) return false

            // if (data.isBuy && !data.isGift) return true



            let arrCode = [EActivityType_Activity_Enum.MonthCard,
            EActivityType_Activity_Enum.WholeLifeCard,
            EActivityType_Activity_Enum.MonthCard1009,
            EActivityType_Activity_Enum.WholeLifeCard1092
            ]
            let find = false
            arrCode.forEach((value) => {
                if (find) return
                let info = ActivityModule.Ins.getInfo(value)
                let data = ActivityModule.Ins.getData(value)
                if (!info || !data) return false
                if (value == EActivityType_Activity_Enum.WholeLifeCard) {
                    if (data.isBuy && !data.isGift) find = true
                }
                else if (value == EActivityType_Activity_Enum.WholeLifeCard1092) {
                    if (!data.isGift) find = true
                }
                else if (value == EActivityType_Activity_Enum.MonthCard || value == EActivityType_Activity_Enum.MonthCard1009) {
                    if (data.buyDt && !data.giftDt) find = true
                }
            })



            return find
        },


        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.WholeLifeCard])

        }
    }



}