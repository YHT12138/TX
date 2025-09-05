
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { MathLabel } from '../../../extension/game/MathLabel';

const { ccclass, property } = cc._decorator;



@ccclass
export class HeroPotentialityAttrItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(cc.Label || MathLabel)
    attrValue: cc.Label | MathLabel = undefined;
    @property(cc.Label || MathLabel)
    addAttrValue: cc.Label | MathLabel = undefined;


    public index: number;

    set data(data: any) {
        this.setData(data);
    }

    public setData(data: any): void {
        if (!data) return;
        this.attrName.string = data.name;
        this.attrValue.string = `+${data.value}`;
        this.addAttrValue.string = `${data.addValue}`;
    }
}
