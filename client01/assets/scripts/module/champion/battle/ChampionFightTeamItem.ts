/*
 * @Author: yg
 * @Date: 2022/05/12
 * @Description: 爬塔战斗界面队伍item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BattleUtils } from "../../battle/utils/BattleUtils";

const { ccclass, property } = cc._decorator;

export interface IChampionFightTeamItemData {
    curHp: number;
    maxHp: number;
    teamName: string;
    leaderIcon: string;
}

@ccclass
export class ChampionFightTeamItem extends BaseComponent implements IListItem {
    @property(cc.Mask)
    public hpBarMask: cc.Mask = undefined;
    @property(cc.Label)
    public totalHpNum: cc.Label = undefined;
    @property(cc.Label)
    public teamName: cc.Label = undefined;
    @property(GameSprite)
    public teamLeaderIcon: GameSprite = undefined;

    private _hpMaskWidth: number;

    public index: number;
    private _data: IChampionFightTeamItemData;

    public get data(): IChampionFightTeamItemData {
        return this._data;
    }

    public set data(data: IChampionFightTeamItemData) {
        this.setData(data);
    }

    public setData(data: IChampionFightTeamItemData): void {
        if (!data) return;
        this._data = data;

        this.teamName.string = data.teamName;
        this.teamLeaderIcon.source = data.leaderIcon;
        this._updateHpBar(data.curHp, data.maxHp);
    }

    private _updateHpBar(cur: number, max: number): void {
        this.totalHpNum.string = BattleUtils.dealNumDisplay(cur);
        if (!this._hpMaskWidth) this._hpMaskWidth = this.hpBarMask.node.width;
        this.hpBarMask.node.width = cur / max * this._hpMaskWidth;
    }
}