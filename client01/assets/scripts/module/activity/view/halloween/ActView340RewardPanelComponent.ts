/*
 * @Author: yg
 * @Date: 2022/10/21
 * @Description: 诡秘之地奖励查看界面item
 */

import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";



const { ccclass, property } = cc._decorator;

export interface IActView340RewardPanelComponentData {
    itemLoader: IEntityDataLoader;
    getNum: number;
    allNum: number;
    nameColor: cc.Color;
    numColor: cc.Color;
}

@ccclass
export class ActView340RewardPanelComponent extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public itemName: cc.Label = undefined;
    @property(cc.Label)
    public numTxt: cc.Label = undefined;


    public index: number;
    private _data: IActView340RewardPanelComponentData;

    private _baseItem: BaseItem;

    public get data(): IActView340RewardPanelComponentData {
        return this._data;
    }

    public set data(data: IActView340RewardPanelComponentData) {
        this.setData(data);
    }

    public setData(data: IActView340RewardPanelComponentData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        let itemLoader = data.itemLoader;
        this._baseItem.loader = itemLoader;
        this.itemName.string = itemLoader.name;
        this.itemName.node.color = data.nameColor;
        this.numTxt.string = `${data.getNum}/${data.allNum}`;
        this.numTxt.node.color = data.numColor;
    }
}