/*
 * @Author: yg
 * @Date: 2023/03/28
 * @Description: 英雄重置活动奖励item
 */

import { BaseItem } from "../../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { IEntityData } from "../../../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

export interface IActView361RewardItemData {
    reward?: IEntityData
}

@ccclass
export class ActView361RewardItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Node)
    public emptyNode: cc.Node = undefined;


    private _baseItem: BaseItem;

    public index: number;
    private _data: IActView361RewardItemData;

    public get data(): IActView361RewardItemData {
        return this._data;
    }

    public set data(data: IActView361RewardItemData) {
        this.setData(data);
    }

    public setData(data: IActView361RewardItemData): void {
        if (!data) return;
        this._data = data;

        if (data.reward) {
            this.baseItemNode.active = true;
            this.emptyNode.active = false;
            if (!this._baseItem) {
                this._baseItem = this.baseItemNode.getComponent(BaseItem);
            }
            this._baseItem.data = data.reward;
        } else {
            this.baseItemNode.active = false;
            this.emptyNode.active = true;
        }
    }
}