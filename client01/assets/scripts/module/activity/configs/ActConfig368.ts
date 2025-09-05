
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";

import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView368 } from "../view/ActView368";


@RegisterActConfig(EActivityType_Activity_Enum.NewNormalDraw2)
export class ActConfig368 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewNormalDraw2
    view = ActView368

    //活动红点依赖活动25，
    moduleInfo = {
        noticeFunc: (code: number) => {


            let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.NewNormalDraw2);
            if (!info) return false
            let content = info.config?.t_const?.cost[0];
            let costCode = content[1];

            let data: IEntityData = {
                type: 3,
                code: costCode
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data)
            return loader.hasNum > 0
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.NewNormalDraw2);
                if (info) {
                    let content = info.config?.t_const?.cost[0];
                    let costCode = content[1];
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.NewNormalDraw2)
            if (info) {
                let content = info.config?.t_const?.cost[0];
                let costCode = content[1];
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }

    }


    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

    }


    setActentranceTopProp = () => {
        let code = this.code;
        let info = ActivityModule.Ins.getInfo(code)
        if (info) {
            let content = info.config?.t_const?.cost[0];
            let costCode = content[1];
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