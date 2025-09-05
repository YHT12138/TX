import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

@ccclass
export class FlyTips extends BaseComponent implements IListItem {

    @property(cc.Label)
    label: cc.Label = null;


    public index = undefined

    private _data = undefined

    get data() {
        return this._data
    }
    set data(value) {

        this._data = value;

        this.label.string = i18n(value[0])
    }


}
