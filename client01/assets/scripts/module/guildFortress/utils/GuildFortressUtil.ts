/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 蝶屋堡垒战相关工具
 */

import { TimerManager } from "../../../core/manager/TimerManager";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";


export class GuildFortressUtil {
    /**模块ID */
    public static readonly ModuleId = MODULE_Common_Enum.GuildFortress;

    /**是否已解锁 */
    public static isUnlock(showTips = false): boolean {
        return UnlockMgr.Ins.checkPass(this.ModuleId, showTips).allow;
    }

    /**获取到目标时间的剩余时间 */
    public static getSurplusTime(targetTime: number): number {
        let curServerTime = TimerManager.Ins.getServerTime();
        return Math.max(targetTime - curServerTime, 0);
    }
}