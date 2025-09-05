
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView336 } from "../view/336/ActView336";

@RegisterActConfig(EActivityType_Activity_Enum.HalloweenSignIn)
export class ActConfig336 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HalloweenSignIn;
    view = ActView336

    moduleInfo = {
        noticeFunc: (code: number) => {
            let data = ActivityModule.Ins.getData(this.code);
            let info = ActivityModule.Ins.getInfo(this.code);
            if (!data || !info) {
                return false
            }
            let datInfo = data.dayInfo ?? []
            let findInfoByCode: {} = {};
            let targeted = data.tasks;
            let targetLength = Object.keys(targeted).length;
            if (targetLength == 0) {
                targeted = [];
                return false
            }

            for (let j = 0; j < targeted.length; j++) {
                let temp = targeted[j];
                findInfoByCode[temp.code] = temp;
            }

            for (let i = 0; i < datInfo.length; i++) {
                let a = datInfo[i]
                let day = a[0]
                if (!a[1]) {
                    let dayConfig = info.config[day - 1][1]
                    let complete = true
                    for (let j = 0; j < dayConfig.length; j++) {
                        let taskConfig = dayConfig[j]
                        let needNum = taskConfig[1][0]
                        let taskCode = taskConfig[0]
                        let taskData = findInfoByCode[taskCode]
                        if (!taskData) {
                            complete = false
                            continue
                        }
                        if (taskData.key < needNum) {
                            complete = false
                        }
                    }
                    if (complete) {
                        return true
                    }
                }
            }


            return false


        },


    }





}