/*
 * @Author: yg
 * @Date: 2022/08/30
 * @Description: 武器升星界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";

const { ccclass, property } = cc._decorator;

export interface IMagicalUpStarAttrItemData {
    /**属性类型 */
    type: EAttrType_Battle_Enum;
    /**左属性数值 */
    leftValue: number;
    /**右属性数值 */
    rightValue: number;
    /**右侧文本颜色 */
    rightValueTxtColor: cc.Color;
}

@ccclass
export class MagicalUpStarAttrItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public leftName: cc.Label = undefined;
    @property(cc.Label)
    public leftValue: cc.Label = undefined;
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;
    @property(cc.Label)
    public rightName: cc.Label = undefined;
    @property(MathLabel)
    public rightValue: MathLabel = undefined;


    public index: number;
    private _data: IMagicalUpStarAttrItemData;

    public get data(): IMagicalUpStarAttrItemData {
        return this._data;
    }

    public set data(data: IMagicalUpStarAttrItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalUpStarAttrItemData): void {
        if (!data) return;
        this._data = data;

        let type = data.type;
        let attrName = GeneralConfig.getAttrName(data.type);
        this.leftName.string = attrName;
        this.leftValue.string = '+' + GeneralConfig.getAttrValueStr(type, data.leftValue, 2);
        this.rightName.string = attrName;
        this.rightValue.prefix = '+';
        this.rightValue.value = GeneralConfig.getAttrValue(type, data.rightValue, 2);
        this.rightValue.suffix = GeneralConfig.getAttrSuffix(type);
        //this.rightName.node.color = data.rightValueTxtColor;
        //this.rightValue.node.color = data.rightValueTxtColor;
    }
}