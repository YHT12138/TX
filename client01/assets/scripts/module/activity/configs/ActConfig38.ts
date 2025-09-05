
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView38 } from "../view/ActView38";

@RegisterActConfig(EActivityType_Activity_Enum.DiamondGifts2)
export class ActConfig38 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DiamondGifts2
    view = ActView38;
    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                // //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let config = info.config
                    for (let i = 0; i < config.length; i++) {
                        let one = config[i][0]
                        let costCode = one[0][2][0][1]
                        BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                    }
                    //手动建立红点树
                    NoticeMgr.Ins.registerCB(NoticeType.ALL_ACTIVITY[this.code], this.shopRedPoint, this)
                    let entrance = ActivityModule.Ins.getActEntranceByCode(code)
                    NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(entrance), NoticeType.ALL_ACTIVITY[this.code])
                }
            }
            return newData
        },

        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let config = info.config
                for (let i = 0; i < config.length; i++) {
                    let one = config[0][0]
                    let costCode = one[0][2][0][1]
                    BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
                }
                NoticeMgr.Ins.removeCB(NoticeType.ALL_ACTIVITY[code])
            }
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code])
        }
    }


    cleaInfo() {
        NoticeMgr.Ins.removeCB(NoticeType.ALL_ACTIVITY[this.code])
    }


    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])
    }


    shopRedPoint() {
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
        if (!info || !data) {
            return false
        }
        let targeted = data.targeted;
        let config = info.config
        for (let i = 0; i < config.length; i++) {
            let shopInfo = config[i][0];
            for (let j = 0; j < shopInfo.length; j++) {
                let item = shopInfo[j]
                if (item[4] == undefined || item[4] != 0) {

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
        }
    }

}
