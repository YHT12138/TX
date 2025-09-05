/*
 * @Author: yg
 * @Date: 2022/10/31
 * @Description: 超值团购下个解锁礼包item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface IActView342NextGiftComponentData {
    openTips: string;
    rewards: number[][];
    price?: number;
    costs?: number[][];
}

@ccclass
export class ActView342NextGiftComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    public nextGiftOpenTips: cc.Label = undefined;
    @property(ListView)
    public nextGiftRewardList: ListView = undefined;
    @property(cc.Label)
    public nextGiftPrice: cc.Label = undefined;
    @property(GameSprite)
    public nextGiftCostIcon: GameSprite = undefined;


    public index: number;
    private _data: IActView342NextGiftComponentData;

    public get data(): IActView342NextGiftComponentData {
        return this._data;
    }

    public set data(data: IActView342NextGiftComponentData) {
        this.setData(data);
    }

    public setData(data: IActView342NextGiftComponentData): void {
        if (!data) return;
        this._data = data;

        this.nextGiftOpenTips.string = data.openTips;
        this.nextGiftRewardList.setItemComponent(BaseItem);
        this.nextGiftRewardList.dataProvider = GeneralConfig.convertRewardList(data.rewards);
        let strNum = 1;
        if (data.price) {
            this.nextGiftCostIcon.node.active = false;
            // strNum = data.price.toString().length;
        } else {
            this.nextGiftCostIcon.node.active = true;
            // strNum = data.costs[0][2].toString().length;
            if (Array.isArray(data?.costs)) {
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(data.costs[0][0], data.costs[0][1]);
                this.nextGiftCostIcon.source = loader.icon;
            }
        }
        this.nextGiftPrice.string = '?'.repeat(strNum);
    }
}