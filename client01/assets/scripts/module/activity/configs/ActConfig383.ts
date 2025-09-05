/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-09 10:36:45
 * @LastEditors: yf
 * @LastEditTime: 2023-08-11 17:05:14
 */

import { VoidDungeonLO } from "../../../config/VoidDungeonLO";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { VoidDungeonProxy } from "../../../proxy/proxy/VoidDungeonProxy";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { BattleVo } from "../../battle/vos/BattleVo";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { HeroModule } from "../../hero/HeroModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView383 } from "../view/ActView383";

@RegisterActConfig(EActivityType_Activity_Enum.VoidDungeon)
export class ActConfig383 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.VoidDungeon;
    view = ActView383;

    moduleInfo = {
        noticeFunc: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code);
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) {
                return false

            }

            let type1 = info.config[1][1]
            let type2 = info.config[2][1]
            let voidDungeonConfig = VoidDungeonLO.store
            let hasGet = HeroModule.Ins.voidDungeonInfo.info?.dungeonRewardDt || (new Dictionary())
            let notice = false
            voidDungeonConfig.foreach((key, value) => {
                if (notice) return
                if (value.type == type1 || value.type == type2) {
                    if (!hasGet.getValue(value.id)) {
                        notice = true
                    }
                }
            })
            return notice
        },

        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
            if (!oldData && newData) {
                VoidDungeonProxy.Ins.GetVoidDugeonInfoRequest()
                BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this.onFightEnd, this)
            }
            return newData
        },


        onPassDay: (code: EActivityType_Activity_Enum) => {
            BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this.onFightEnd, this)
        }

    }


    onFightEnd(target, args) {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeVoidDungeon) {
            ActivityModule.Ins.openViewByCode(this.code, {
                lastBattleId: battleVo.clientKey
            })
            // EntityDataParser.Ins.handleClientRewardAndCost(battleVo.clientReward, undefined, true)
        }
    }

}