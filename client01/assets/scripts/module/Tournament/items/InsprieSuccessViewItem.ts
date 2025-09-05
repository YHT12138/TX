import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";


const { ccclass, property } = cc._decorator;

export interface InsprieSuccessViewItemData {
    /**属性名 */
    name?: string;
    /**左值 */
    leftAttr: number;
    /**左值后缀 */
    leftAttrSuffix?: string;
    /**右值，传-1则不显示 */
    rightAttr: number;
    /**右值后缀 */
    rightAttrSuffix?: string;
    /**是否展示背景 */
    showBackground?: boolean;
    /**属性名位置 */
    namePosX?: number;
    /**左值属性位置 */
    leftAttrPosX?: number;
    /**是否使用缩略数字显示属性值，默认否 */
    formatValue?: boolean;
}

@ccclass
export class InsprieSuccessViewItem extends BaseComponent implements IListItem {

    @property(cc.Label)
    valueName: cc.Label = undefined;
    @property(MathLabel)
    leftAttr: MathLabel = undefined;
    @property(MathLabel)
    rightAttr: MathLabel = undefined;
    @property(GameSprite)
    background: GameSprite = undefined;
    @property(GameSprite)
    upArrow: GameSprite = undefined;
    @property(GameSprite)
    rightArrow: GameSprite = undefined;

    renderOrders?: string[];
    isSelect?: boolean;


    public index: number;
    private _data: InsprieSuccessViewItemData;

    public get data(): InsprieSuccessViewItemData {
        return this._data;
    }

    public set data(data: InsprieSuccessViewItemData) {
        this.setData(data);
    }

    public setData(data: InsprieSuccessViewItemData) {
        if (this.valueName) {
            this.valueName.string = data.name || "";
            if (data.namePosX) this.valueName.node.x = data.namePosX;
        }



        if (this.leftAttr) {
            this.leftAttr.delay = 1.4;
            let value: any = data.formatValue ? NumberFormatUtils.formatNumStyle1(data.leftAttr) : data.leftAttr;
            // this.leftAttr.string = value + (data.leftAttrSuffix || '');
            this.leftAttr.value = 0;
            this.leftAttr.value = value;
            this.leftAttr.suffix = data.leftAttrSuffix || "";


            if (data.leftAttrPosX) this.leftAttr.node.x = data.leftAttrPosX;
        }

        if (this.rightAttr) {
            this.rightAttr.delay = 1.4;

            let show = data.rightAttr != -1;
            if (this.rightArrow) {
                this.rightArrow.node.active = show;
            }
            this.rightAttr.node.active = show;
            if (show) {
                if (data.formatValue) {
                    NumberFormatUtils.formatNumStyleToMathValue(data.rightAttr, this.rightAttr);
                    if (data.rightAttrSuffix) this.rightAttr.suffix += data.rightAttrSuffix;
                } else {
                    this.rightAttr.value = data.leftAttr ?? 0;
                    this.rightAttr.suffix = data.rightAttrSuffix || "";
                    this.rightAttr.value = data.rightAttr;
                }
            }
        }

        if (this.background) {
            this.background.enabled = data.showBackground;
        }

        if (this.upArrow) {
            this.rightAttr.node.color = data.leftAttr < data.rightAttr ? new cc.Color().fromHEX("#21AA92") : new cc.Color().fromHEX("#2a2a36");
            this.upArrow.node.active = data.leftAttr < data.rightAttr;
        }
    }
}
