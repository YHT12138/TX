
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView71 } from "../view/71/ActView71";

@RegisterActConfig(EActivityType_Activity_Enum.UltimateJump)
export class ActConfig71 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.UltimateJump;
    view = ActView71;

    moduleInfo = {
        noticeFunc: (code: number) => {


            let info = ActivityModule.Ins.getInfo(code);    
            if (!info) return false
            let data = ActivityModule.Ins.getData(code);    

            let max=data.hGrade??0
            let config  = JSON.parse(info.content);
            for (let i = 0; i < config[0].length; i++) {
                let p = config[0][i];
                let target=p[1];
                if(target>max){
                    return true
                }
            }
            return false
        },
    }

}