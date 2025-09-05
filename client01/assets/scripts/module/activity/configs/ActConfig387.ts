import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityModule } from "../ActivityModule";
import { ActView387 } from "../view/ActView387";
import { Act387ConfigType, Act387DataType } from "../types/ActivityClientEnum";

@RegisterActConfig(EActivityType_Activity_Enum.ThousandDraws)
export class ActConfig387 implements ActivityConfigInterface {
  code = EActivityType_Activity_Enum.ThousandDraws;
  view = ActView387;

  moduleInfo = {
    noticeFunc: (code: number) => {
      //拿到数据
      let info = ActivityModule.Ins.getInfo(code);
      let data: Act387DataType = ActivityModule.Ins.getData(code);
      
      for (const key in data.dayInfo) {
        let info = data.dayInfo[key]
        if (info.canReceive == 1 || info.canRechargeReceive == 1) {
          return true;
        } 
      }
      return false;
    },
    
    isOpen: (code: EActivityType_Activity_Enum) => {
      let info = ActivityModule.Ins.getInfo(code);
      let data: Act387DataType = ActivityModule.Ins.getData(code);
      if (!info || !data) return false;
      if (Object.keys(data).length == 0) {
        return false;
      }
      if (data.count + 1 > (info.config as Act387ConfigType)[0].length) {
        return false;
      }
      return true;
    },
  };
}
