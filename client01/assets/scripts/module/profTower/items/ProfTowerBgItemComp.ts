/*
 * @Author: yg
 * @Date: 2023/07/10
 * @Description: 职业塔背景item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IProfTowerBgItemCompData {
    index: number;
    bottomSource: string;
    topSource: string;
}

@ccclass
export class ProfTowerBgItemComp extends BaseComponent implements IListItem {
    @property(cc.Node)
    public bottom: cc.Node = undefined;
    @property(cc.Node)
    public top: cc.Node = undefined;
    @property(GameSprite)
    public bottom1Img: GameSprite = undefined;
    @property(GameSprite)
    public bottom2Img: GameSprite = undefined;
    @property(GameSprite)
    public top1Img: GameSprite = undefined;
    @property(GameSprite)
    public top2Img: GameSprite = undefined;


    public index: number;
    private _data: IProfTowerBgItemCompData;

    public get data(): IProfTowerBgItemCompData {
        return this._data;
    }

    public set data(data: IProfTowerBgItemCompData) {
        this.setData(data);
    }

    public setData(data: IProfTowerBgItemCompData): void {
        if (!data) return;
        this._data = data;

        let isBottom = data.index == 0;
        this.bottom.active = isBottom;
        this.top.active = !isBottom;
        this.bottom1Img.source = data.bottomSource;
        this.bottom2Img.source = data.bottomSource;
        this.top1Img.source = data.topSource;
        this.top2Img.source = data.topSource;
    }
}