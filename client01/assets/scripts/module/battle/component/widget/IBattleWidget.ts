/**
 * @description: 
 * @author: chenxia
 */
import { List } from "../../../../extension/basecore/List";
import { BattleData, BattleEntityData, BattleTeamData } from "../../data/BattleDataDefine";

export interface IBattleWidget
{
    onBattleDataChanged(battleData: BattleData): void;

    onTeamInfoChanged(teamDatas: List<BattleTeamData>): void;

    onEntitiesDataChanged( entityDatas: List<BattleEntityData> ): void;

    onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, value: number, status: number, buffType: number): void;

    onDead(entityID: number, status: number) : void;

    onBattleEnd(): void;

    onBackgroundStatusChanged(v: boolean): void;

    onEntityStartAction(entityID: number): void;

    onEntityFinishAction(entityID: number): void;

    reset(): void;

    clear(): void;
}