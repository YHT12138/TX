import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView52 } from "../view/ActView52";

/**
 * @description: 累充活动 
 */
@RegisterActConfig(EActivityType_Activity_Enum.OpenServerRecharge)
export class ActConfig52 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.OpenServerRecharge
    view = ActView52

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let allConfig = info.config
            let curAmount = data.amount
            let targeted = JSON.parse(data.targeted)
            if (!targeted[0]) targeted = []
            let curCycle = data.curCycle || 1
            let config: any
            for (let index in allConfig[1]) {
                let item = allConfig[1][index]
                if (item[0] == curCycle) {
                    config = item[1]
                    break
                }
            }
            if (!config) return false
            let dataList: any[] = []
            let curStage = 1
            for (let key in config) {
                let item = config[key]
                let targetAmount = item[1]
                let stage = item[3] || 1

                let status = REWARD_STATUS.AVAILABLE
                if (targeted.indexOf(item[0]) != -1) {
                    status = REWARD_STATUS.RECEIVED
                } else if (curAmount < targetAmount) {
                    status = REWARD_STATUS.GO_RECHARGE
                }
                let title = i18n`累计充值 ${item[1]}可领取`
                let codeList = []
                if (codeList.indexOf(this.code) >= 0) {
                    title = i18n`今日充值任意金额可领取`
                }
                let data = {
                    activityCode: this.code,
                    id: targetAmount,
                    title: item[1] ? title : i18n("免费领取"),
                    tips: item[1] ? `${curAmount}/${targetAmount}` : "",
                    status: status,
                }
                if (stage > curStage) {
                    //下一阶段
                    let isAllGet = true
                    dataList.forEach(e => {
                        if (e.status != REWARD_STATUS.RECEIVED) isAllGet = false
                    })
                    if (isAllGet) {
                        //全领了
                        if (config[parseInt(key) + 1]) {
                            //还有
                            curStage = stage
                            dataList.splice(0, dataList.length)
                            dataList.push(data)
                        } else {
                            //没了
                            dataList.push(data)
                            break;
                        }
                    } else {
                        break
                    }
                } else {
                    dataList.push(data)
                }
            }
            for (let i = 0; i < dataList.length; i++) {
                if (dataList[i].status == REWARD_STATUS.AVAILABLE)
                    return true
            }

            return false
        }
    }
}