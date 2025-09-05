import { IListItem } from "../../../../component/ui/list/ListView";
import { ATTR_TYPE } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { MathLabel } from "../../../../extension/game/MathLabel";
import { EAttrType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { EEquipAttrType_Fishing_Enum } from "../../../../proxy/proto/FishingProto";

export interface ICommonAttrComponentData {
    /**属性类型 */
    type?: EAttrType_Battle_Enum | EEquipAttrType_Fishing_Enum;
    // 属性读取方式，是鱼的还是人物属性
    attrType: number;
}

const { ccclass, property } = cc._decorator;

interface ISimpleAttrComponentData extends ICommonAttrComponentData {


    /**特殊属性图标路径 */
    directIconSource?: string;

    /**特殊属性文本 */
    directNameTxt?: string;
    /**属性类型文本颜色 */
    typeTxtColor?: cc.Color;
    /**属性类型文本大小 */
    typeTxtSize?: number;
    /**后面拼接的支付 */
    appendTxt?: string;


    /**属性数值 */
    value?: number;
    /**初始属性数值，为空是没有动画 */
    initValue?: number;
    /**属性数值前缀 */
    valuePrefix?: string;
    /**属性数值文本颜色 */
    valueTxtColor?: cc.Color;
    /**属性数值文本大小 */
    valueTxtSize?: number;
    /**是否使用缩略数字显示属性值，默认否 */
    formatValue?: boolean;
    /**特殊属性值 */
    directValue?: number;
    /**特殊属性值后缀，主要用于百分比属性显示 */
    directValueSuffix?: string;
    /**保留几位小数点（需要使用label） */
    toFixed?: number

}

@ccclass
export class SimpleAttrComponent extends BaseComponent implements IListItem {

    @property(GameSprite)
    iconSprite: GameSprite = undefined;

    @property(cc.Label)
    attrName: cc.Label = undefined;

    @property({ tooltip: "需要读取的属性字段" })
    valueKey: string = "value";

    @property(cc.Label || MathLabel)
    attrValue: cc.Label | MathLabel = undefined;


    public index: number;

    protected onLoad(): void {

    }

    set data(data: ISimpleAttrComponentData) {
        this.setData(data);
    }

    public setData(data: ISimpleAttrComponentData): void {
        if (!data) return;
        let type = data.type;

        //图标
        if (this.iconSprite && (type || data.directIconSource)) {
            this.iconSprite.source = data.directIconSource ?? GeneralConfig.getAttrIcon(type);
        }


        //名称
        if (this.attrName && (type || data.directNameTxt)) {
            let genValue = data.attrType == ATTR_TYPE.Player ? GeneralConfig.getAttrName(type) : GeneralConfig.getFishingAttrName(type);
            let content = data.directNameTxt ?? genValue
            this.attrName.string = data.appendTxt ? (content + data.appendTxt) : content

            if (data.typeTxtColor) {
                this.attrName.node.color = data.typeTxtColor;
            }
            if (data.typeTxtSize) {
                this.attrName.fontSize = data.typeTxtSize;
            }
        }

        let valueData = this.valueKey ? data[this.valueKey] : data.value;
        if (this.attrValue) {
            if (valueData != undefined || data.directValue) {
                let toFixed = data.toFixed ? data.toFixed : 0;
                let genValue = data.attrType == ATTR_TYPE.Player ? GeneralConfig.getAttrValue(type, valueData, toFixed) : GeneralConfig.getFishingAttrValue(type, valueData, toFixed);
                let value = data.directValue ?? genValue
                let prefix = (data?.valuePrefix ?? '');
                let suffix = data.directValueSuffix ?? GeneralConfig.getAttrSuffix(type);
                if (this.attrValue instanceof MathLabel) {
                    if (data.initValue != null) {
                        this.attrValue.value = data.initValue;
                    }
                    if (!data.directValue && data.formatValue) {
                        NumberFormatUtils.formatNumStyleToMathValue(value, this.attrValue, prefix);
                        this.attrValue.suffix += suffix;
                    } else {
                        this.attrValue.prefix = prefix;
                        this.attrValue.suffix = suffix;
                        this.attrValue.value = value;
                    }
                } else {
                    let valueStr = value.toString();
                    if (!data.directValue && data.formatValue) {
                        valueStr = NumberFormatUtils.formatNumStyle1(value);
                    }
                    this.attrValue.string = prefix + valueStr + suffix;
                }

                if (data.valueTxtColor) {
                    this.attrValue.node.color = data.valueTxtColor;
                }
                if (data.valueTxtSize) {
                    this.attrValue.fontSize = data.valueTxtSize;
                }
            } else {
                this.attrValue.string = '';
            }
        }
    }
}
