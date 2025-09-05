import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityModule } from "../ActivityModule";
import { ActView8 } from "../view/ActView8";
import { Act8DataType } from "../types/ActivityClientEnum";

@RegisterActConfig(EActivityType_Activity_Enum.DailySignIn)
export class ActConfig8 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DailySignIn;
    view = ActView8;

    moduleInfo = {
        noticeFunc: (code: number) => {
            //拿到数据
            let info = ActivityModule.Ins.getInfo(code);
            let data: Act8DataType = ActivityModule.Ins.getData(code);

            if (!info || !data) {
                return false;
            }

            let targeted = (data.targeted || []) as number[];
            if (Object.keys(targeted).length === 0) {
                targeted = [];
            }
            return targeted.length < data.count;
        },
    }
}