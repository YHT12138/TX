
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView122 } from "../view/ActView122";
import { ActView29 } from "../view/ActView29";

@RegisterActConfig(EActivityType_Activity_Enum.FestivalEnvoy)
export class ActConfig29 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.FestivalEnvoy
    view = ActView29;


    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                // //第一次进入，添加监听
                let codeArr = [this.code]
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
                NoticeMgr.Ins.registerCB(NoticeType.ALL_ACTIVITY[this.code], this.shop29RedPoint, this)
                let entrance = ActivityModule.Ins.getActEntranceByCode(code)
                NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(entrance), NoticeType.ALL_ACTIVITY[this.code])
            }
            return newData
        },
        onPassDay: (code: number) => {
            let codeArr = [this.code]
            codeArr.forEach((value) => {
                let forCode = value
                let info = ActivityModule.Ins.getInfo(forCode);
                if (info) {
                    let content = JSON.parse(info.content)
                    let costCode = content[0][2][0][1]
                    BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
                }
                NoticeMgr.Ins.removeCB(NoticeType.ALL_ACTIVITY[this.code])

            })
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {

            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

        }
    }



    cleaInfo() {
        NoticeMgr.Ins.removeCB(NoticeType.ALL_ACTIVITY[this.code])

    }


    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])
    }

    /**29 */
    shop29RedPoint() {
        let arrCode = [this.code]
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


                let buyItem = item[1];
                let itemType = buyItem[0][0]
                let itemCode = buyItem[0][1]
                if (itemType == EEntityType_Common_Enum.EEntityTypeItem) {
                    let buyLoader = EntityDataLoader.Ins.getDataLoader({ type: itemType, code: itemCode })
                    //@ts-ignore
                    if (BagModule.Ins.checkSkinHasGet(buyLoader)) {
                        continue
                    }
                }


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