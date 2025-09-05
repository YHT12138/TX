import { PerformType } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act2DataType } from "../types/ActivityClientEnum";
import { ActView345 } from "../view/ActView345";

@RegisterActConfig(EActivityType_Activity_Enum.Newfirstrecharge)

export class ActConfig345 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.Newfirstrecharge;
    view = ActView345;

    moduleInfo = {
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act2DataType) => {
            let moduleId = ActivityModule.Ins.getActivityModuleId(code);
            if (UnlockMgr.Ins.checkPass(moduleId, false).allow) {
                HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
                let Act345Code: any = UserCacheMgr.Ins.getData(`Act${code}PassDayOpen`) || 0;
                let pass = false;
                if (Act345Code && Act345Code.time) {
                    let cur = TimerManager.Ins.getServerTime();
                    let saveTime = Act345Code.time;
                    let day = Math.floor((cur - saveTime) / 86400);
                    if (day >= 1) {
                        pass = true
                    }
                }

                if (Act345Code == 0 || pass) {
                    if (!ActivityModule.Ins.isViewHasOpen(code)) {
                        //审核服配置 屏蔽首充
		                if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
                            if (this.moduleInfo.isOpen(code)) {
                                UIMgr.Ins.open(ActView345, UILayerType.View, { activityCode: code });
                                let cur = TimerManager.Ins.getServerTime(false);
                                let date = new Date(cur * 1000);
                                date.setHours(0, 0, 0);
                                let save = Math.floor(date.getTime() / 1000);
                                UserCacheMgr.Ins.saveData(`Act${code}PassDayOpen`, { time: save });
                            }
                        }
                    }
                }
            }
        },

        isOpen: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;

            return !(data.oneisget && data.twoisget && data.threeisget)
        },

        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let config = info.config[1];
            let dataList = [];
            let buyDt = data.lDt;
            /** 购买后第几天 */
            let day: number = 0;
            /** 购买后第几天 */
            if (buyDt != 0) {
                day = Math.ceil((TimerManager.Ins.getServerTime() - buyDt) / 86400)
            }
            let ret: boolean = false;
            for (let i = 0; i < config.length; i++) {
                let curData = config[i];
                let isReceive: boolean = false;
                let isCanReceive: boolean = false;
                switch (curData[0]) {
                    case 1:
                        isCanReceive = day >= 1 && !!data.lDt
                        isReceive = !!data.oneisget;
                        break;
                    case 2:
                        isCanReceive = day >= 2 && !!data.lDt
                        isReceive = !!data.twoisget;
                        break;
                    case 3:
                        isCanReceive = day >= 3 && !!data.lDt
                        isReceive = !!data.threeisget;
                        break;
                }
                if (isCanReceive && !isReceive) {
                    ret = true;
                    break;
                } else {
                    ret = false;
                }
            }
            return ret;
        }
    }
}