import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView355 } from "../view/ActView355";


@RegisterActConfig(EActivityType_Activity_Enum.IWD_IntimacyGift)
export class ActConfig355 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.IWD_IntimacyGift
    view = ActView355

    moduleInfo = {
        noticeFunc: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;

            let config = info.config
            let targeted = data || [];
            if (Object.keys(targeted).length === 0) {
                targeted = [];
            }
            let ret: boolean = false;
            let curIntimacy: number = 0;
            for (let i = 0; i < config.length; i++) {
                let standardInfo = config[i][1];
                let curInfo = targeted.filter((item) => item.id == config[i][0]);

                let rewardInfo = curInfo[0]?.rewardInfo || [];
                if (Object.keys(rewardInfo).length === 0) {
                    rewardInfo = [];
                }
                let index = rewardInfo.length;

                if (curInfo[0]?.intimacy) {
                    curIntimacy = curInfo[0].intimacy ?? 0
                    if (index == standardInfo.length) {
                        ret = false;
                    } else {
                        if(curIntimacy >= standardInfo[index][0]){
                            return ret = true;
                        }
                    }
                } else {
                    curIntimacy = 0;
                    ret = false;
                }
            }
            return ret;
        }
    }
}