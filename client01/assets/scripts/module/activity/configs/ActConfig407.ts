import { TimerManager } from "../../../core/manager/TimerManager";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act407ConfigType, Act407DataType } from "../types/ActivityClientEnum";
import { ActView407 } from "../view/407/ActView407";

@RegisterActConfig(EActivityType_Activity_Enum.SevenDayCarnival)
export class ActConfig407 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SevenDayCarnival;
    view = ActView407;

    moduleInfo = {
        noticeFunc: (code: number) => {
            // 每天首次登录时，出现红点提示，进入后红点消失
            let key = `ShowRedFlag_${code}`;
            let cacheData: { enterActView: boolean } = UserCacheMgr.Ins.getTodayData(key);
            if (!cacheData?.enterActView) return true;
            // 有奖励可领取给红点
            let config: Act407ConfigType = ActivityModule.Ins.getInfo(code)?.config;
            if (!config) return false;
            let data: Act407DataType = ActivityModule.Ins.getData(code);
            let curDay = this._getCurDay(code);
            // 任务可领取
            for (let i = 0; i < config.t_task.length; ++i) {
                let info = config.t_task[i];
                let tasks = Array.isArray(data?.tasks) ? data.tasks : [];
                let task = tasks.find((value) => value.code == info.code);

                if (task?.targeted) continue;

                // 未到开启天数
                if (info.days > curDay) continue;

                // 领取不限制时间
                // if (info.onlyTheDay && curDay != info.days) continue;

                let curNum = task?.key ?? 0;
                let taskTarget: number[] = JSON.parse(info.target) ?? [];
                let targetNum = taskTarget[0] ?? 0;
                if (curNum >= targetNum) return true;
            }
            // 免费礼包可领取
            for (let i = 0; i < config.t_gift_list.length; ++i) {
                let info = config.t_gift_list[i];
                if (info.product_id) continue;

                if (info.days > curDay) continue;

                let giftBuyRecord = Array.isArray(data?.giftBuyRecord) ? data.giftBuyRecord : [];
                let curBuyNum = 0;
                for (let i = 0; i < giftBuyRecord.length; ++i) {
                    let value = giftBuyRecord[i];
                    if (value.id == info.id) {
                        curBuyNum = value.num;
                        break;
                    }
                }
                let maxBuyNum = info.limit;
                if (curBuyNum >= maxBuyNum) continue;

                if (info.costs.length == 0) return true;
            }
            // 积分奖励可领取
            let curScore = data?.taskScore ?? 0;
            for (let i = 0; i < config.t_prog_reward.length; ++i) {
                let info = config.t_prog_reward[i];
                let needNum = info.num;

                if (curScore < needNum) continue;

                let taskProgRecord = Array.isArray(data?.taskProgRecord) ? data.taskProgRecord : [];
                if (taskProgRecord.includes(info.id)) continue;

                return true;
            }

            return false;
        }
    }

    setNoticeTree(code: EActivityType_Activity_Enum) {
        if (code == EActivityType_Activity_Enum.SevenDayCarnival) {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_407_ENTRANCE, NoticeType.ALL_ACTIVITY[code]);
        } else {
            NoticeMgr.Ins.setChildType(NoticeType.ACT_1407_ENTRANCE, NoticeType.ALL_ACTIVITY[code]);
        }
    };

    private _getCurDay(actCode: number): number {
        let info = ActivityModule.Ins.getInfo(actCode);
        return Math.ceil(((TimerManager.Ins.getServerTime() - info.startDt) / 86400));
    }
}