import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView11 } from "../view/ActView11";


@RegisterActConfig(EActivityType_Activity_Enum.CollectHero)
export class ActConfig11 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CollectHero
    view = ActView11

    moduleInfo = {
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {

            let info = ActivityModule.Ins.getInfo(code)
            let config = info.config
            let genericityList: { [key: number]: { [key: number]: { [key: number]: number } } } = newData.genericityList || {}
            let code2num = {}

            let getNum = (race: number = 0, profession: number = 0, initstar: number = 0) => {
                let num = 0
                let t1: { [key: number]: { [key: number]: number } }[] = []
                if (race) {
                    if (genericityList[race - 1])
                        t1 = [genericityList[race - 1]]
                } else {
                    for (let index in genericityList) {
                        let item = genericityList[index]
                        t1.push(item)
                    }
                }
                let t2: { [key: number]: number }[] = []
                if (profession) {
                    t1.forEach(t => {
                        if (t && t[profession - 1])
                            t2.push(t[profession - 1])
                    })
                } else {
                    t1.forEach(t => {
                        if (t) {
                            for (let index in t) {
                                let item = t[index]
                                item && t2.push(item)
                            }
                        }
                    })
                }
                if (initstar) {
                    t2.forEach(t => {
                        if (t && t[initstar]) {
                            num += t[initstar]
                        }
                    })
                } else {
                    t2.forEach(t => {
                        if (t) {
                            for (let index in t) {
                                let e = t[index]
                                e && (num += e)
                            }
                        }
                    })
                }
                return num
            }

            for (let index in config) {
                let item = config[index]
                if (item[1][0][0] == 1) {
                    let race = item[1][0][1]
                    let perfession = item[1][0][2]
                    let star = item[1][0][3]

                    let code = `${race < 10 ? "0" + race : race}${perfession < 10 ? "0" + perfession : perfession}${star < 10 ? "0" + star : star}`
                    let curNum = getNum(race, perfession, star)

                    code2num[code] = curNum
                }

            }
            newData.code2num = code2num
            return newData
        },
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let config = info.config

            let targeted = data.targeted || [];
            let specialListspecialList = data.specialListspecialLista || [];
            let code2num = data.code2num || {}

            for (let index in config) {
                let item = config[index]
                let status = REWARD_STATUS.UNAVAILABLE
                if (item[1][0][0] == 1) {
                    let race = item[1][0][1]
                    let perfession = item[1][0][2]
                    let star = item[1][0][3]
                    let num = item[1][0][4]

                    let code = `${race < 10 ? "0" + race : race}${perfession < 10 ? "0" + perfession : perfession}${star < 10 ? "0" + star : star}`
                    let curNum = code2num[code] ? code2num[code] : 0

                    if (curNum >= num)
                        status = REWARD_STATUS.AVAILABLE

                    if (targeted.indexOf(item[0]) >= 0) {
                        status = REWARD_STATUS.RECEIVED
                    }
                } if (item[1][0][0] == 2) {
                    let code = item[1][0][1]
                    let num = item[1][0][2]

                    let config = GeneralConfig.getEntityConfigByCode(code)
                    if (config) {
                        let curNum = 0
                        for (let index in specialListspecialList) {
                            let item = specialListspecialList[index]
                            if (item.code == code)
                                num = item.num
                        }
                        if (curNum >= num)
                            status = REWARD_STATUS.AVAILABLE

                        if (targeted.indexOf(item[0]) >= 0) {
                            status = REWARD_STATUS.RECEIVED
                        }
                    }
                }
                if (status == REWARD_STATUS.AVAILABLE)
                    return true
            }
            return false
        }
    }
}