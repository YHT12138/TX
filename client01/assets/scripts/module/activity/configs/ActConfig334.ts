import { TimerManager } from "../../../core/manager/TimerManager";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act334ConfigType, Act334DataType } from "../types/ActivityClientEnum";
import { ActView334 } from "../view/ActView334";

@RegisterActConfig(EActivityType_Activity_Enum.PassGift)
export class ActConfig334 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.PassGift;
    view = ActView334;

    private readonly CacheStr = "act334Showed";
    private _showedCode: List<number>;
    private get showedCode() {
        if (!this._showedCode) {
            let cache = UserCacheMgr.Ins.getData(this.CacheStr) as List<number>;
            if (cache) {
                this._showedCode = cache;
            } else {
                this._showedCode = new List<number>();
            }
        }
        return this._showedCode;
    }

    moduleInfo = {
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: Act334DataType, newData: Act334DataType) => {
            return newData;
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            // 临时弹窗逻辑，后面需要互斥界面栈支持
            let info = ActivityModule.Ins.getInfo(code)
            if (!info) return
            let config: Act334ConfigType = info.config
            let targeted = newData.targeted || [];
            let giftsInfo = newData.timeLimit || {};
            let serverTime = TimerManager.Ins.getServerTime();
            let showGiftCode = 0;
            let maxTime = 0
            for (const giftCode in giftsInfo) {
                let code = +giftCode;
                // if (this.showedCode.indexOf(code) !== -1) continue;
                if (targeted.indexOf(code) !== -1) continue;
                let giftInfo = giftsInfo[giftCode];
                if (giftInfo.endDt < serverTime) continue;
                let totalTime = 0
                for (const giftTypeInfo of config) {
                    if (giftTypeInfo[0] == giftInfo.giftType) {
                        totalTime = giftTypeInfo[1]
                        break;
                    }
                }


                if (giftInfo.endDt - totalTime < maxTime) continue;
                // this.showedCode.push(code);
                showGiftCode = code;
                maxTime = giftInfo.endDt - totalTime
            }
            if (showGiftCode) {
                UserCacheMgr.Ins.saveData(this.CacheStr, this.showedCode);
                ActivityModule.Ins.openViewByCode(code, { giftCode: showGiftCode });
            }
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
        getEndDt: (code: number) => {
            let data: Act334DataType = ActivityModule.Ins.getData(code);
            let minDt = Number.MAX_VALUE;
            let targeted = data.targeted || [];
            let giftsInfo = data.timeLimit || {};
            for (const giftCode in giftsInfo) {
                let code = +giftCode;
                if (targeted.indexOf(code) !== -1) continue;
                let giftInfo = giftsInfo[giftCode];
                if (giftInfo.endDt < minDt) minDt = giftInfo.endDt;
            }
            return minDt;
        }
    }
}