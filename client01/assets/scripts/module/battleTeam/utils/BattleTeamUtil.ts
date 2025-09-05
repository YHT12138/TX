/*
 * @Author: yg
 * @Date: 2023/06/25
 * @Description: 
 */

import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleTeamModule } from "../BattleTeamModule";

export class BattleTeamUtil {
    /**判断对应队伍是否已解锁 */
    public static isTeamUnlock(teamId: number, showTips = false): boolean {
        // 只要使用多队伍的模块解锁，三个队伍就全部解锁，这里直接认为已解锁，因为多队伍布阵只有在进玩法界面才会出现，这个时候模块都是已解锁的
        return true;
        if (teamId == BattleTeamModule.Ins.MainTeamId) return true;

        let moduleId = MODULE_Common_Enum['BattleFormation' + teamId];
        if (moduleId) {
            return UnlockMgr.Ins.checkPass(moduleId, showTips).allow;
        }
        return false;
    }

    /**判断多队伍功能模块是否解锁 */
    public static isBattleTeamModuleUnlock(moduleId: MODULE_Common_Enum, showTips = false): boolean {
        // 这里改为判断对应模块是否解锁
        return UnlockMgr.Ins.checkPass(moduleId, showTips).allow;
        return this.isTeamUnlock(BattleTeamModule.Ins.MainTeamId + 1, showTips);
    }
}