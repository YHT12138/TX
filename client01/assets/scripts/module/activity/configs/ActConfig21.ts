import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { Act2DataType, Act2ConfigType } from "../types/ActivityClientEnum";
import { ActView21 } from "../view/ActView21";
import { PlayerModule } from "../../player/PlayerModule";
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { ChannelModule } from "../../channel/ChannelModule";

@RegisterActConfig(EActivityType_Activity_Enum.UserNameRecharge)
export class ActConfig21 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.UserNameRecharge;
    view = ActView21;

    moduleInfo = {
        noticeFunc: (code: any) => {
            let data: Act2DataType = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;
            let targeted = data.targeted || [];
            if (PlayerModule.Ins.hasBindPhone && targeted.length <= 0) {
                return true;
            } else {
                return false;
            }
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: Act2DataType) => {
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
        isOpen: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;
            let targeted = data.targeted || [];

            if (targeted.length <= 0) {
                if ((SDKMgr.Ins.getPerformConfig(PerformType.CheckBindPhoneBySdk, 0))) {
                    return ChannelModule.Ins.openBindPhone
                } else if ((SDKMgr.Ins.getPerformConfig(PerformType.BindPhone, 0) || SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneBySdk, 0))) {
                    let config1 = JSON.parse(info.content)[0];
                    let num = data.amount || 0;
                    let count = PlayerModule.Ins.playerVip.rechargeInfo.count
                    let hasContinueLoginDay = PlayerModule.Ins.playerInfo.actConLoginDays
                    if (num >= config1[1] && count >= config1[3] && hasContinueLoginDay >= config1[4]) {
                        return true;
                    } else {
                        return false;
                    }
                }
            } else {
                return false
            }

        },
    }
}