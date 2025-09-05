
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView10367 } from "../view/10367/ActView10367";



@RegisterActConfig(EActivityType_Activity_Enum.NewNormalDraw3)
export class ActConfig10367 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewNormalDraw3
    view = ActView10367
    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code);
            if (!info) return false
            let content = JSON.parse(info.content)
            let actCost = content?.t_const?.cost[0];
            let type = actCost[0];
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
                let info = ActivityModule.Ins.getInfo(code);
                let content = JSON.parse(info.content)
                let costCode = content?.t_const?.cost[1];
                BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            let content = JSON.parse(info.content)
            let costCode = content?.t_const?.cost[1];
            BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
        }

    }


    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

    }

    setActentranceTopProp = () => {
        let info = ActivityModule.Ins.getInfo(this.code)
        if (info) {
            let content = JSON.parse(info.content);
            let cost = content.t_const.cost[0];
            let costCode = cost[1];
            return {
                data: [
                    [3, costCode, false],
                ],
                gap: 35
            }
        }
        return undefined
    };

}