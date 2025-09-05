import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act342ConfigType, Act342DataType } from "../types/ActivityClientEnum";
import { ActView342 } from "../view/ActView342";

@RegisterActConfig(EActivityType_Activity_Enum.GroupBuying)
export class ActConfig342 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.GroupBuying;
    view = ActView342;

    moduleInfo = {
		noticeFunc: (code: EActivityType_Activity_Enum) => {
            let config: Act342ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            let data: Act342DataType = ActivityModule.Ins.getData(code);
            if (!config || !data) return false;

            let curAllPlayerBuyNum = data.buyCount ?? 0;
            let cacheData = UserCacheMgr.Ins.getData<List<number>>(`Act342Red_${code}`);
            if (cacheData == undefined) {
                cacheData = new List<number>();
            }
            for (let rmbGift of config[1]) {
                if (curAllPlayerBuyNum >= rmbGift[4]) {
                    let giftCode = rmbGift[0];
                    let curGiftBuyNum = data.targeted ? (data.targeted[giftCode] ?? 0) : 0;
                    if (curGiftBuyNum < rmbGift[3] && cacheData.indexOf(giftCode) == -1) {
                        return true;
                    }
                }
            }
			return false;
		},
	};
}