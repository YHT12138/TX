import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView413 } from "../view/413/ActView413";


/**
 *  幸运转盘
 */

@RegisterActConfig(EActivityType_Activity_Enum.HeroLuckyTurntable)
export class ActConfig413 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HeroLuckyTurntable
    typeCode = EActivityType_Activity_Enum.HeroLuckyTurntable

    view = ActView413

    moduleInfo = {
        // isOpen: (code: EActivityType_Activity_Enum) => {
        //     if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 0) {
        //         return false;
        //     }

        //     if (HangUpModule.Ins.challengeInfo.sectionId <= ActConfig411.OpenSection) {
        //         return false;
        //     }

        //     return true;
        // },
   
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
            this.code = code;
            return newData
        },
    }



    setActentranceTopProp = () => {
        let code = this.code
        let info = ActivityModule.Ins.getInfo(code)
        if (info) {
            let config = ActivityModule.Ins.getInfo(code).config;
            let costs = config?.["t_const"]?.["cost"]?.[0] || [1, 1];
            return {
                data: [
                    [costs[0], costs[1], false],
                ],
                gap: 35
            }
        }
        return undefined
    };
}