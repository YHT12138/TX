import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";


const { ccclass, property } = cc._decorator;

@ccclass
export class ActView348RewBaseItemComp extends BaseComponent {

    @property(BaseItem)
    baseItem: BaseItem = null;


    @property(cc.Node)
    check: cc.Node = null;



    private _data = undefined

    get data() {
        return this._data
    }

    set data(value) {
        this._data = value;
        this.baseItem.data = value.itemRew;
        if (this.check) this.check.active = value.get;
        UIUtils.setBlack(this.node, value.get);
    }

}
