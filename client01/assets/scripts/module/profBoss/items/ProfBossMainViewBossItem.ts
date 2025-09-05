/*
 * @Author: yg
 * @Date: 2023/07/05
 * @Description: 试炼boss
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IProfBossMainViewBossItemData {
    itemBgSource: string;
    bossImgSource: string;
    bossName: string;
    openTime: string;
    gray: boolean;
}

@ccclass
export class ProfBossMainViewBossItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public bossImg: GameSprite = undefined;
    @property(cc.Label)
    public bossName: cc.Label = undefined;
    @property(cc.Label)
    public openTime: cc.Label = undefined;


    public index: number;
    private _data: IProfBossMainViewBossItemData;

    public get data(): IProfBossMainViewBossItemData {
        return this._data;
    }

    public set data(data: IProfBossMainViewBossItemData) {
        this.setData(data);
    }

    public setData(data: IProfBossMainViewBossItemData): void {
        if (!data) return;
        this._data = data;

        this.itemBg.source = data.itemBgSource;
        this.bossImg.source = data.bossImgSource;
        this.bossName.string = data.bossName;
        this.openTime.string = data.openTime;
        UIUtils.setGrey(this.node, data.gray);
    }
}