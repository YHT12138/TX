
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";

import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Actview1023 } from "../view/1023/ActView1023";
import { Actview23 } from "../view/ActView23";


@RegisterActConfig(EActivityType_Activity_Enum.ThanksgivingFeast)
export class ActConfig1023 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ThanksgivingFeast
    view = Actview1023

    //活动红点依赖活动1025，
    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(1025);
            if (!info) return false
            let content = info.config
            let costCode = content[0];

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
                let info = ActivityModule.Ins.getInfo(1025);
                if (info) {
                    let content = info.config
                    let costCode = content[0];
                    BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(1025)
            if (info) {
                let content = info.config
                let costCode = content[0];
                BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
            }
        }

    }

    setActentranceTopProp = () => {
        let code = this.code + 2
        let info = ActivityModule.Ins.getInfo(code)
        if (info) {
            let content = info.config
            let costCode = content[0];
            return {
                data: [
                    [3, costCode, false],
                ],
                gap: 35
            }
        }
        return undefined
    };

    updateRedPoint() {

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code])

    }




}