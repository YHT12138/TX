import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { ACTIVITY_ENTRANCE, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView249 } from "../view/249/ActView249";

@RegisterActConfig(EActivityType_Activity_Enum.BeachDiaoBao)
export class ActConfig249 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.BeachDiaoBao
    view = ActView249

    moduleInfo = {
        noticeFunc: (code: number) => {
            // let info = ActivityModule.Ins.getInfo(code);
            // let data = ActivityModule.Ins.getData(code);
            // if (!info || !data) return false;
            // let config = info.config;
            // let snowConfig = config[10];
            // let targeted = ((Object.keys(data.targeted).length != 0) && data.targeted) || [];
            // let maxLevel = data.maxLevel || 0;
            // let ret: boolean = false;
            // for (let i = 0; i < snowConfig.length; i++) {
            //     let item = snowConfig[i];
            //     let id = item[0];
            //     let level = item[3];
            //     let status = REWARD_STATUS.UNAVAILABLE;
            //     if (targeted.indexOf(id) >= 0) {
            //         status = REWARD_STATUS.RECEIVED;
            //     } else if (maxLevel >= level) {
            //         status = REWARD_STATUS.AVAILABLE;
            //     }
            //     if (status == REWARD_STATUS.AVAILABLE) {
            //         ret = true;
            //         break;
            //     }
            // }
            // return ret;

            return this.check249Notice(code) || this.check28Notice(code);
        }
    }

    setNoticeTree(code: EActivityType_Activity_Enum) {
        NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.COMMON), NoticeType.ALL_ACTIVITY[code]);
        NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], NoticeType.ACT_249_REDPOINT);
        NoticeMgr.Ins.registerCB(NoticeType.ACT_249_REDPOINT, this.check249Notice.bind(this, code), this);

        let eleCfg = ActivityElementLO.get(code);
        let code28 = JSON.parse(eleCfg.element);
        if (code28) {
            NoticeMgr.Ins.setChildType(NoticeType.ALL_ACTIVITY[code], [NoticeType.ALL_ACTIVITY[code28], NoticeType.ACT_249_REDPOINT]);
        }
    };

    cleaInfo(){
        NoticeMgr.Ins.removeCB(NoticeType.ACT_249_REDPOINT)

    }
    updateRedPoint() {
        // NoticeMgr.Ins.updateNotice(NoticeType.ACT_249_REDPOINT, this.code);
        // let eleCfg = ActivityElementLO.get(this.code);
        // let code28 = JSON.parse(eleCfg.element);
        // if (code28) {
        //     NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code28], code28);
        // }
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
    };

    check249Notice(code: EActivityType_Activity_Enum) {
        let info = ActivityModule.Ins.getInfo(code);
        let data = ActivityModule.Ins.getData(code);
        if (!info || !data) return false;
        let config = info.config;
        let snowConfig = config[10];
        let targeted = ((Object.keys(data.targeted).length != 0) && data.targeted) || [];
        let maxLevel = data.maxLevel || 0;
        let ret: boolean = false;
        for (let i = 0; i < snowConfig.length; i++) {
            let item = snowConfig[i];
            let id = item[0];
            let level = item[3];
            let status = REWARD_STATUS.UNAVAILABLE;
            if (targeted.indexOf(id) >= 0) {
                status = REWARD_STATUS.RECEIVED;
            } else if (maxLevel >= level) {
                status = REWARD_STATUS.AVAILABLE;
            }
            if (status == REWARD_STATUS.AVAILABLE) {
                ret = true;
                break;
            }
        }

        return ret;
    }

    check28Notice(code: EActivityType_Activity_Enum) {
        let ret = false;
        let eleCfg = ActivityElementLO.get(code);
        let code28 = JSON.parse(eleCfg.element);

        if (NoticeMgr.Ins.isNoticeShow(NoticeType.ALL_ACTIVITY[code28])) {
            ret = true;
        }

        return ret;
    }


    setActentranceTopProp = () => {
        let code = this.code
        let info = ActivityModule.Ins.getInfo(code)
        if (info) {
            let config = info.config;
            let costs = config[0];
            return {
                data: costs,
                gap: 35
            }
        }
        return undefined
    };


}