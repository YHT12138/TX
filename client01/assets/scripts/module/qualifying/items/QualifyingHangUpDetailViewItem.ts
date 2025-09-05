/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛挂机奖励详情界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IQualifyingHangUpDetailViewItemData {
    icon: string;
    tips: string;
}

@ccclass
export class QualifyingHangUpDetailViewItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public rewardIcon: GameSprite = undefined;
    @property(cc.Label)
    public rewardTips: cc.Label = undefined;


    public index: number;
    private _data: IQualifyingHangUpDetailViewItemData;

    public get data(): IQualifyingHangUpDetailViewItemData {
        return this._data;
    }

    public set data(data: IQualifyingHangUpDetailViewItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingHangUpDetailViewItemData): void {
        if (!data) return;
        this._data = data;

        this.rewardIcon.source = data.icon;
        this.rewardTips.string = data.tips;
    }
}