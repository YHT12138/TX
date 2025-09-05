
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { GeneralConfig } from '../../../core/constant/GeneralConfig';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { MathLabel } from '../../../extension/game/MathLabel';
import { EAttrType_Battle_Enum } from '../../../proxy/proto/BattleProto';

const { ccclass, property } = cc._decorator;

export interface HandBookMagicAttrCompData {
    name: string,
    value1: string,
    valueMax: string,
    color: number
}



@ccclass
export class HandBookMagicAttrComp extends BaseComponent implements IListItem {
    @property(cc.Label)
    attrName: cc.Label = undefined;

    @property(cc.Label)
    attrValue: cc.Label = undefined;


    @property(cc.Label)
    attrValueMax: cc.Label = undefined;


    public index: number;

    set data(data: HandBookMagicAttrCompData) {
        this.attrName.string = data.name;
        this.attrValue.string = "+" + data.value1
        this.attrValueMax.string = "(MAX+" + data.valueMax + ")"
        if (data.color < 6) {
            this.attrValueMax.node.active = false
        }
        else {
            this.attrValueMax.node.active = true
        }
    }




}
