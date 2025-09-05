import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem, ListView } from '../../../component/ui/list/ListView';
const { ccclass, property } = cc._decorator;

@ccclass
export class ShopPageItem extends BaseComponent implements IListItem {

    @property(ListView)
    list_item: ListView = undefined;

    public index: number = 0;

    private _isStart: boolean = false;
    private _data: any;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        this._update();
    }

    public set data(data: any) {
        this._data = data;
        this._update();
    }

    private _update() {
        if (this._data && this._isStart) {
            this.list_item.dataProvider = this._data.list_items;
        }
    }
}