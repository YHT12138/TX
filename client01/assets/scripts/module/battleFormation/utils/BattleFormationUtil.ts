/*
 * @Author: yg
 * @Date: 2022/09/21
 * @Description: 
 */

import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleFormationModule } from "../BattleFormationModule";

export class BattleFormationUtil {
    /**判断对应队伍是否已解锁 */
    public static isTeamUnlock(teamId: number, showTips = false): boolean {
        if (teamId == BattleFormationModule.Ins.MainTeamId) return true;

        let moduleId = MODULE_Common_Enum['BattleFormation' + teamId];
        if (moduleId) {
            return UnlockMgr.Ins.checkPass(moduleId, showTips).allow;
        }
        return false;
    }

    /**判断对应队伍是否映射已满，接口废弃 */
    // public static isTeamMapMax(teamId: number): boolean {
    //     let heroDic = BattleFormationModule.Ins.getTeamHeroDic(teamId);
    //     if (heroDic) {
    //         let allHeroList = HeroModule.Ins.heroList;
    //         let num = 0;
    //         let subTypeMap: { [subType: number]: boolean } = {};
    //         for (let i = 0; i < allHeroList.length; ++i) {
    //             let mainHero = allHeroList.get(i);
    //             let teamHero = BattleFormationModule.Ins.getTeamHero(teamId, mainHero.uuid);
    //             if (teamHero.originalUuid) {
    //                 // 每个英雄只会存在一个，所以算法可行
    //                 let mainHeroCfg = HeroLO.get(mainHero.code);
    //                 let teamHeroCfg = HeroLO.get(teamHero.code);
    //                 if (!subTypeMap[mainHeroCfg.subType]) {
    //                     num++;
    //                 }
    //                 subTypeMap[mainHeroCfg.subType] = true;
    //                 subTypeMap[teamHeroCfg.subType] = true;
    //                 if (num >= HeroModule.Ins.MaxFormationHeroNum) return true;
    //             }
    //         }
    //     }
    //     return false;
    // }
}