import { MathUtils } from "../../../core/utils/MathUtils";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GuildModule } from "../../guild/GuildModule";
import { GuildModuleEventType } from "../../guild/types/GuildModuleEventType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act363ConfigType, Act363DataType } from "../types/ActivityClientEnum";
import { Act363EventType } from "../view/363/ActView363";
import { ActView1363 } from "../view/363/ActView1363";


@RegisterActConfig(EActivityType_Activity_Enum.GuildCultivate1)
export class ActConfig1363 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.GuildCultivate1;
    view = ActView1363;

    moduleInfo = {
        onDataUpdate: (code: number, oldData: Act363DataType, newData: Act363DataType) => {
            if (!oldData) {
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let content: Act363ConfigType = JSON.parse(info.content);
                    let costItemCode = content?.t_const?.muck_item;
                    if (costItemCode) {
                        BagModule.Ins.addItemListen(costItemCode, this._updateRed, this);
                    }
                }
                GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._updateRed, this);
            }
            return newData
        },
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let content: Act363ConfigType = JSON.parse(info.content);
                let costItemCode = content?.t_const?.muck_item;
                if (costItemCode) {
                    BagModule.Ins.removeItemListen(costItemCode, this._updateRed, this);
                }
                GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._updateRed, this);
            }
        },
        noticeFunc: (code: number) => {
            let config: Act363ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            let data: Act363DataType = ActivityModule.Ins.getData(code);
            if (!config || !data) return false;

            if (!GuildModule.Ins.isJoinGuild()) return false;

            // 有肥料
            let itemCode = config.t_const.muck_item;
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeItem, code: itemCode, num: 1 });
            if (loader.hasNum > 0) return true;

            // 有事件
            let event = data.events ?? 0;
            if (MathUtils.checkBit(event, Act363EventType.Cut - 1)) return true;
            if (MathUtils.checkBit(event, Act363EventType.Water - 1)) return true;
            if (MathUtils.checkBit(event, Act363EventType.Pest - 1)) return true;

            // 进度奖励可领取
            let curNum = data.score ?? 0;
            for (let i = 0; i < config.t_prog_reward.length; ++i) {
                let value = config.t_prog_reward[i];
                if (curNum >= value.num) {
                    if (!MathUtils.checkBit(data.proRwd ?? 0, value.id - 1)) {
                        return true;
                    }
                }
            }

            return false;
        },
    }

    setActentranceTopProp = () => {
        let code = this.code;
        let config: Act363ConfigType = ActivityModule.Ins.getInfo(code).config;
        if (config) {
            let costCode = config.t_const?.muck_item;
            if (costCode) {
                return {
                    data: [
                        [EEntityType_Common_Enum.EEntityTypeItem, costCode, false],
                    ],
                    gap: 35
                }
            }
        }
        return undefined
    };

    private _updateRed() {
        let code = this.code;
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
    }
}