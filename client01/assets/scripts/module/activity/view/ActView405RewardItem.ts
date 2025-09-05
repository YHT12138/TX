/*
 * @Author: yg
 * @Date: 2023/07/31
 * @Description: 
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface IActView405RewardItemData {
    type: number;
    code: number;
    num: number;
}

@ccclass
export class ActView405RewardItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public itemName: cc.Label  = undefined;


    public index: number;
    private _data: IActView405RewardItemData;

    private _baseItem: BaseItem;

    public get data(): IActView405RewardItemData {
        return this._data;
    }

    public set data(data: IActView405RewardItemData) {
        this.setData(data);
    }

    public setData(data: IActView405RewardItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data);
        this._baseItem.loader = loader;
        this.itemName.string = loader.name;
        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
    }
}