import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface InsprieViewItemData {
    costname: string;
    value: string;
    cahValue?: string;
    indexU: number
}

@ccclass
export class InsprieViewItem extends BaseComponent implements IListItem {

    @property(GameLabel)
    public costname: GameLabel = undefined;
    @property(GameLabel)
    public value: GameLabel = undefined;
    @property(GameLabel)
    public chaValue: GameLabel = undefined;

    @property(GameSprite)
    public bg: GameSprite = undefined;

    index: number;
    renderOrders?: string[];
    isSelect?: boolean;

    private _data: InsprieViewItemData;

    public get data(): InsprieViewItemData {
        return this._data;
    }
    public set data(data: InsprieViewItemData) {
        this.setData(data);
    }

    public setData(data: InsprieViewItemData): void {
        if (!data) return;
        this._data = data;

        this.costname.string = this._data.costname;
        this.value.string = this._data.value;
        if (this._data.cahValue) {
            this.chaValue.string = this._data.cahValue;
        } else {
            this.chaValue.node.active = false;
        }

        if (this.bg) {
            this.bg.node.active = ((this._data.indexU + 1) % 2) != 0;
        }

    }
}
