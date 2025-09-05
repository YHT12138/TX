import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityModule } from "../ActivityModule";
import { ActView389, ActView389StateType, isHasUnReceiveReward } from "../view/389/ActView389";

@RegisterActConfig(EActivityType_Activity_Enum.CollectHeroNew)
export class ActConfig389 implements ActivityConfigInterface {
  code = EActivityType_Activity_Enum.CollectHeroNew;
  view = ActView389;

  moduleInfo = {
    noticeFunc: (code: number) => {
      //拿到数据
      let info = ActivityModule.Ins.getInfo(code);
      let data = ActivityModule.Ins.getData(code);

      return isHasUnReceiveReward(info?.config, data, ActView389StateType.Normal) || isHasUnReceiveReward(info?.config, data, ActView389StateType.Advanced);
    },

    isOpen: (code: EActivityType_Activity_Enum) => {
      return true;
    },
  };
}
