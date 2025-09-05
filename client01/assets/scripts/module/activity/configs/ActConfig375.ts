import { MathUtils } from "../../../core/utils/MathUtils";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act375ConfigType, Act375DataType } from "../types/ActivityClientEnum";
import { ActView375 } from "../view/375/ActView375";

@RegisterActConfig(EActivityType_Activity_Enum.SendCake)
export class ActConfig375 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SendCake;
    view = ActView375;

    moduleInfo = {
        onDataUpdate: (code: number, oldData: Act375DataType, newData: Act375DataType) => {
            if (!oldData) {
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content: Act375ConfigType = JSON.parse(info.content);
                    content[0].forEach((cost) => {
                        if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                            BagModule.Ins.addItemListen(cost[1], this._onItemUpdate, this);
                        }
                    })
                }

            }
            return newData
        },
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content: Act375ConfigType = JSON.parse(info.content);
                content[0].forEach((cost) => {
                    if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                        BagModule.Ins.removeItemListen(cost[1], this._onItemUpdate, this);
                    }
                })
            }
        },
        noticeFunc: (code: number) => {
            let config: Act375ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            let data: Act375DataType = ActivityModule.Ins.getData(code);
            if (!config || !data) return false;

            if (EntityDataLoader.Ins.checkEnough(config[0], false)) return true;

            let score = data.score ?? 0;
            let flage = data?.rewardFlag ?? 0;
            let rewards = config[1];
            for (let i = 0; i < rewards.length; ++i) {
                let info = rewards[i];
                if (info[1] <= score && !MathUtils.checkBit(flage, info[0])) {
                    return true;
                }
            }

            return false;
        },
    }

    private _onItemUpdate() {
        let code = this.code;
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
    }
}