import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityModule } from "../ActivityModule";
import { ActView353 } from "../view/353/ActView353";
import { NoticeType } from "../../notice/NoticeType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { BagModule } from "../../bag/BagModule";
import { IResourseBarData } from "../../common/component/ResourceBarComponent";

@RegisterActConfig(EActivityType_Activity_Enum.FlopGame)
export class ActConfig353 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.FlopGame
    view = ActView353

    moduleInfo = {
        noticeFunc: (code: number) => {
            let data_1 = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!info || !data_1) return false
            let content: [] = info.config
            for (let i = 0; i < content.length; i++) {
                let c = content[i][1][0];
                let needNum = c[2];
                let needData: IEntityData = {
                    type: c[0],
                    code: c[1]
                }
                let loader = EntityDataLoader.Ins.getDataLoader(needData)
                if (loader.hasNum >= needNum) {
                    return true
                }
            }
            return false
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                //第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content: [] = info.config
                    for (let i = 0; i < content.length; i++) {
                        let c = content[i][1][0];
                        let costCode = c[1];
                        BagModule.Ins.addItemListen(costCode, this.updateRedPoint, this)
                    }
                }
            }
            return newData
        },


        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content: [] = info.config
                for (let i = 0; i < content.length; i++) {
                    let c = content[i][1][0];
                    let costCode = c[1];
                    BagModule.Ins.removeItemListen(costCode, this.updateRedPoint, this)
                }
            }
        }

    }

    setActentranceTopProp = () => {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let dataaa: IResourseBarData = {
                data: [],
                gap: 35
            }
            let content: [] = info.config
            for (let i = 0; i < content.length; i++) {
                let c = content[i][1][0];
                let type = c[0];
                let costCode = c[1];
                let cd = [type, costCode, false]
                dataaa.data.push(cd)
            }
            return dataaa
        }
        return undefined
    };



    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code],this.code)
    }



}