import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView392 } from "../view/ActView392";

@RegisterActConfig(EActivityType_Activity_Enum.NewLimitTimeRanking)
export class ActConfig392 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewLimitTimeRanking;
    view = ActView392;

    moduleInfo = {
        noticeFunc: (code: number) => {
			// 开启后给与红点，进去一次后就不显示了
            let moduleId = ActivityModule.Ins.getActivityModuleId(code);
			if (UnlockMgr.Ins.checkPass(moduleId, false).allow) {
				if (!UserCacheMgr.Ins.getBaseTypeData(`ActConfig392_${code}`)) {
					return true;
				}
			}
			return false
		},
    };
}