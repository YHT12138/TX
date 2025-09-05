/*
 * @Author: yg
 * @Date: 2022/09/20
 * @Description: 天命箭头item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface ISummonerArrowItemData {

}

@ccclass
export class SummonerArrowItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;


    public index: number;
    private _data: ISummonerArrowItemData;

    public get data(): ISummonerArrowItemData {
        return this._data;
    }

    public set data(data: ISummonerArrowItemData) {
        this.setData(data);
    }

    public setData(data: ISummonerArrowItemData): void {
        if (!data) return;
        this._data = data;
    }
}