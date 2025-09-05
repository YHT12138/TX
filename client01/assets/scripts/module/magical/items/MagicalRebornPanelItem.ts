/*
 * @Author: yg
 * @Date: 2022/08/24
 * @Description: 武器重生界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { IEntityData } from "../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

export interface IMagicalRebornPanelItemData {
    itemData: IEntityData;
}

@ccclass
export class MagicalRebornPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        return this._baseItem;
    }

    public index: number;
    private _data: IMagicalRebornPanelItemData;

    public get data(): IMagicalRebornPanelItemData {
        return this._data;
    }

    public set data(data: IMagicalRebornPanelItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalRebornPanelItemData): void {
        if (!data) return;
        this._data = data;

        this.baseItem.data = data.itemData;
    }
}