/*
 * @Author: yg
 * @Date: 2022/05/26
 * @Description: 英雄重生下阵界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { IEntityData } from "../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

export interface IHeroRebornPutDownPanelItemData {
    itemData: IEntityData;
}

@ccclass
export class HeroRebornPutDownPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;

    private _baseItem: BaseItem;

    public index: number;
    private _data: IHeroRebornPutDownPanelItemData;

    public get data(): IHeroRebornPutDownPanelItemData {
        return this._data;
    }

    public set data(data: IHeroRebornPutDownPanelItemData) {
        this.setData(data);
    }

    public setData(data: IHeroRebornPutDownPanelItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        this._baseItem.data = data.itemData;
    }
}