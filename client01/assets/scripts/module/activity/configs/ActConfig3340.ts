
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3340 } from "../view/halloween/ActView3340";

@RegisterActConfig(EActivityType_Activity_Enum.SchoolStartKnockCan)
export class ActConfig3340 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SchoolStartKnockCan;
    view = ActView3340;
    moduleInfo = {
        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {

                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content = JSON.parse(info.content);
                    let cost = content[6][0];
                    let code = cost[1];
                    BagModule.Ins.addItemListen(code, this.onItemupdate, this);
                    let exchangeCode = content[8];
                    if (exchangeCode) {
                        let parent = NoticeType.makeActivityType(code);
                        NoticeMgr.Ins.setChildType(parent, [NoticeType.makeActivityType(exchangeCode)]);
                    }
                }

            }
            return newData
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            NoticeMgr.Ins.updateNotice(NoticeType.ACT_340)
        },
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content = JSON.parse(info.content);
                let cost = content[6][0];
                let code = cost[1];
                BagModule.Ins.removeItemListen(code, this.onItemupdate, this);
            }
        },
    }

    //设置红点父子关系
    setNoticeTree(code: EActivityType_Activity_Enum) {
        let parent = NoticeType.makeActivityType(code)
        NoticeMgr.Ins.setChildType(parent, [NoticeType.ACT_340])
        NoticeMgr.Ins.registerCB(NoticeType.ACT_340, this.check340Notice, this)
    }

    cleaInfo(){
        NoticeMgr.Ins.removeCB(NoticeType.ACT_340)
    }

    check340Notice() {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let content = JSON.parse(info.content);
            let cost = content[6][0];
            let loader: IEntityDataLoader =  EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
            return loader.hasNum > 0;
        }
    }

    onItemupdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ACT_340);
    }

}