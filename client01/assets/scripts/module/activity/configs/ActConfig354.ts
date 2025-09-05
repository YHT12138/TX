import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto"
import { ActivityModule } from "../ActivityModule"
import { RegisterActConfig } from "../RegisterActConfig"
import { ActivityConfigInterface } from "../base/ActivityConfigInterface"
import { ActView354 } from "../view/354/ActView354View"


@RegisterActConfig(EActivityType_Activity_Enum.GluttonousSnake)
export class ActConfig354 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.GluttonousSnake
    view = ActView354



    moduleInfo = {

        noticeFunc: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) {
                return false
            }

            let a = info.config[1][info.config[1].length - 1][0]
            let b = data?.hGrade ?? 0

            return a > b

        },


    }




}