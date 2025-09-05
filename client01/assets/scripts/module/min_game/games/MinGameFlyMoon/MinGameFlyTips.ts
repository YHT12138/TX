import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

@ccclass
export class MinGameFlyTips extends BaseComponent implements IListItem {

    @property(cc.Label)
    label: cc.Label = null;


    public index = undefined

    private _data = undefined

    get data() {
        return this._data
    }
    set data(value) {

        this._data = value;

        this.label.string = value[0]

    }


}
