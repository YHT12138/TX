
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView351 } from "../view/351/ActView351View";


@RegisterActConfig(EActivityType_Activity_Enum.ValentineSendFlowers)
export class ActConfig351 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ValentineSendFlowers
    view = ActView351

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let content = info.config[0]
            let costCode = content[0][1];
            let dataaa: IEntityData = {
                type: EEntityType_Common_Enum.EEntityTypeItem,
                code: costCode
            }
            let loader = EntityDataLoader.Ins.getDataLoader(dataaa)
            return loader.hasNum > 0
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content = info.config[0]
                    let costCode = content[0][1];
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            if (info) {
                let content = info.config[0]
                let costCode = content[0][1];
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }
    }


  
    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code)

    }




}