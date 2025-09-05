import { ACTIVITY_ENTRANCE, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView122 } from "../view/ActView122";

@RegisterActConfig(EActivityType_Activity_Enum.ExchangeShop)
export class ActConfig122 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ExchangeShop
    view = ActView122;


    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                //第一次进入，添加监听
                //读取配置拿code
                // let info = ActivityModule.Ins.getInfo(code)
                let code2 = undefined
                if (code == 122 || code == 1122) {
                    code2 = [122, 1122]
                }
                else if (code == 4122 || code == 5122) {
                    code2 = [4122, 5122]
                }
                else {
                    code2 = [this.code, this.code]
                }
                // if (!info.config[0][4]) {
                //     return newData
                // }
                //let code2 = info.config[0][4];
                let codeArr = code2
                codeArr.forEach((value) => {
                    let forCode = value
                    let info = ActivityModule.Ins.getInfo(forCode);
                    if (info) {
                        let content = JSON.parse(info.content)
                        let costCode = content[0][2][0][1]
                        BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                    }
                })
                //手动建立红点树
                NoticeMgr.Ins.registerCB(NoticeType.ACT_122_REDPOINT, this.shop122RedPoint, this)
                NoticeMgr.Ins.registerCB(NoticeType.ACT_1122_REDPOINT, this.shop1122RedPoint, this)
                NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], [NoticeType.ACT_122_REDPOINT, NoticeType.ACT_1122_REDPOINT])
                NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.COMMON), NoticeType.ALL_ACTIVITY[code])

            }
            return newData
        },
        onPassDay: (code: number) => {
            // let info = ActivityModule.Ins.getInfo(code)
            // if (!info.config[0][4]) {
            //     return
            // }
            // let code2 = info.config[0][4];
            let code2 = undefined
            if (code == 122 || code == 1122) {
                code2 = [122, 1122]
            }
            else if (code == 4122 || code == 5122) {
                code2 = [4122, 5122]
            }
            else {
                code2 = [this.code, this.code]
            }
            let codeArr = code2
            codeArr.forEach((value) => {
                let forCode = value
                let info = ActivityModule.Ins.getInfo(forCode);
                if (info) {
                    let content = JSON.parse(info.content)
                    let costCode = content[0][2][0][1]
                    BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
                }
                NoticeMgr.Ins.removeCB(NoticeType.ACT_122_REDPOINT)
                NoticeMgr.Ins.removeCB(NoticeType.ACT_1122_REDPOINT)
            })
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            this.updateRedPoint()
        }
    }



    cleaInfo() {
        NoticeMgr.Ins.removeCB(NoticeType.ACT_122_REDPOINT)
        NoticeMgr.Ins.removeCB(NoticeType.ACT_1122_REDPOINT)
    }

    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ACT_122_REDPOINT)
        NoticeMgr.Ins.updateNotice(NoticeType.ACT_1122_REDPOINT)
    }

    /**122红点 */
    shop122RedPoint() {
        // let info = ActivityModule.Ins.getInfo(this.code)
        let code2 = undefined//info.config[0][4];

        if (this.code == 122 || this.code == 1122) {
            code2 = [122, 1122]
        }
        else if (this.code == 4122 || this.code == 5122) {
            code2 = [4122, 5122]
        }
        else {
            code2 = [this.code, this.code]

        }

        let arrCode = [code2[0]]
        for (let i = 0; i < arrCode.length; i++) {
            let forCode = arrCode[i]
            let info = ActivityModule.Ins.getInfo(forCode)
            let data = ActivityModule.Ins.getData(forCode)
            if (!info || !data) {
                continue
            }
            let targeted = data.targeted;
            let content = info.config
            let config = content
            for (let i = 0; i < config.length; i++) {
                let item = config[i];
                let id = item[0]
                let costs = item[2]
                let buyTimes = item[3]
                let hasBuy = 0
                for (let index in targeted) {
                    let item = targeted[index]
                    if (item.code == id) {
                        hasBuy = item.times
                        break;
                    }
                }
                if (hasBuy < buyTimes) {
                    let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
                    if (itemCostLoader.hasNum >= costs[0][2]) {
                        return true
                    }
                }
            }
        }
        return false

    }

    /**1122红点 */
    shop1122RedPoint() {
        // let info = ActivityModule.Ins.getInfo(this.code)

        let code2 = undefined//info.config[0][4];
        if (this.code == 122 || this.code == 1122) {
            code2 = [122, 1122]
        }
        else if (this.code == 4122 || this.code == 5122) {
            code2 = [4122, 5122]
        }
        else {
            code2 = [this.code, this.code]
        }
        let arrCode = [code2[1]]
        for (let i = 0; i < arrCode.length; i++) {
            let forCode = arrCode[i]
            let info = ActivityModule.Ins.getInfo(forCode)
            let data = ActivityModule.Ins.getData(forCode)
            if (!info || !data) {
                continue
            }
            let targeted = data.targeted;
            let content = info.config
            let config = content
            for (let i = 0; i < config.length; i++) {
                let item = config[i];
                let id = item[0]
                let costs = item[2]
                let buyTimes = item[3]
                let hasBuy = 0
                for (let index in targeted) {
                    let item = targeted[index]
                    if (item.code == id) {
                        hasBuy = item.times
                        break;
                    }
                }
                if (hasBuy < buyTimes) {
                    let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
                    if (itemCostLoader.hasNum >= costs[0][2]) {
                        return true
                    }
                }
            }
        }
        return false
    }

}