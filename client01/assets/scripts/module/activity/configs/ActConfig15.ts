
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { LuckyTableView } from "../view/LuckyTableView";


@RegisterActConfig(EActivityType_Activity_Enum.Turntable)
export class ActConfig15 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Turntable
    view = LuckyTableView


    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code);
            if (!info) return false
            let content = JSON.parse(info.content)
            let actCost = content[0][0]
            let type = actCost[0]
            let data: IEntityData = {
                type: type,
                code: actCost[1]
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data)
            return loader.hasNum > 0
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(this.code);
                if (info) {
                    let content = JSON.parse(info.content)
                    let costCode = content[0][0][1]
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code);
            if (info) {
                let content = JSON.parse(info.content)
                let costCode = content[0][0][1]
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }

    }


    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

    }

}