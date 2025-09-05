/*
 * @Author: yg
 * @Date: 2022/03/15
 * @Description: 通用消耗道具组件，（baseItem样式）
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { IEntityData } from "../entites/base/IEntityData";
import { EntityDataLoader } from "../entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface ICommonCostItemComponentData {
    cost: IEntityData;
}

@ccclass
export class CommonCostItemComponent extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.RichText)
    public costTxt: cc.RichText = undefined;

    public index: number;
    private _data: ICommonCostItemComponentData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.touchEnable = true;
        }
        return this._baseItem;
    }

    public get data(): ICommonCostItemComponentData {
        return this._data;
    }

    public set data(data: ICommonCostItemComponentData) {
        this.setData(data);
    }

    public setData(data: ICommonCostItemComponentData): void {
        if (!data) return;
        this._data = data;

        this.baseItem.data = data.cost;
        this.scheduleOnce(() => this.baseItem.isShowNumLabel = false);

        let type = data.cost.type;
        let code = data.cost.code;
        let num = data.cost.num;
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
        let textHave = `${NumberFormatUtils.formatNumStyle1(loader.hasNum)}`;
        let textNeed = "/" + `${NumberFormatUtils.formatNumStyle1(num)}`;
        let color = loader.hasNum >= num ? "86feec" : "ff5c73";
        textHave = `<color=#${color}>${textHave}</c>`;
        this.costTxt.string = textHave + textNeed;
    }
}