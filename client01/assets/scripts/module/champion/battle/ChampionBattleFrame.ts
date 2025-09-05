/*
 * @Author: yg
 * @Date: 2022/05/12
 * @Description: 爬塔战斗界面
 */

import { ChampionLO } from "../../../config/ChampionLO";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleFrame } from "../../battle/view/BattleFrame";
import { ProfTowerModule } from "../../profTower/ProfTowerModule";
import { ProfTowerModuleEventType } from "../../profTower/types/ProfTowerModuleEventType";
import { ChampionModule } from "../ChampionModule";
import { ChampionModuleEventType } from "../types/ChampionModuleEventType";

@RefClass
export class ChampionBattleFrame extends BattleFrame {
    private _floorName: cc.Label;

    protected initUI(): void {
        super.initUI();
        this._updateTowerInfo();
    }

    private _updateTowerInfo(): void {
        this._floorName = this._resBase.getComponent("floorName", cc.Label);
        if (this._battleType == EBattleType_Battle_Enum.EBattleTypeChampion) {
            let cfg = ChampionLO.get(ChampionModule.Ins.curChallengeId);
            if (cfg) {
                this.fightName.string = cfg.towerName;
                this._floorName.string = cfg.name;
            }
        } else if (this._battleType == EBattleType_Battle_Enum.EBattleTypeProfPagoda) {
            let cfg = ProfTowerModule.Ins.getTowerCfg(ProfTowerModule.Ins.curChallengeModuleId, ProfTowerModule.Ins.curChallengeId);
            if (cfg) {
                this.fightName.string = cfg.towerName;
                this._floorName.string = cfg.name;
            }
        } else {
            this._floorName.string = '';
        }
    }

    public addEvents(): void {
        super.addEvents();
		ChampionModule.Ins.addListener(ChampionModuleEventType.RefreshBattleTowerInfo, this._updateTowerInfo, this);
        ProfTowerModule.Ins.addListener(ProfTowerModuleEventType.RefreshBattleTowerInfo, this._updateTowerInfo, this);
	}

    public removeEvents(): void {
        super.removeEvents();
        ChampionModule.Ins.removeListener(ChampionModuleEventType.RefreshBattleTowerInfo, this._updateTowerInfo, this);
        ProfTowerModule.Ins.removeListener(ProfTowerModuleEventType.RefreshBattleTowerInfo, this._updateTowerInfo, this);
	}
}