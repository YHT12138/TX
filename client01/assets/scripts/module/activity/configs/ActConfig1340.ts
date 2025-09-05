
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView1340 } from "../view/halloween/ActView1340";

@RegisterActConfig(EActivityType_Activity_Enum.LanternKnockCan)
export class ActConfig1340 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LanternKnockCan;
    view = ActView1340;
    typeCode = EActivityType_Activity_Enum.NanGuaDeng;

    //设置红点父子关系
    setNoticeTree(code: EActivityType_Activity_Enum) {
        // 暂时不用支持同时开多个，先跟340用同一个红点吧
        let parent = NoticeType.makeActivityType(code);
        NoticeMgr.Ins.setChildType(parent, [NoticeType.ACT_340]);
        NoticeMgr.Ins.registerCB(NoticeType.ACT_340, this.check340Notice, this);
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
    cleaInfo(){
        NoticeMgr.Ins.removeCB(NoticeType.ACT_340)

    }
}