
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { GeneralConfig } from '../../../core/constant/GeneralConfig';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { MathLabel } from '../../../extension/game/MathLabel';
import { EAttrType_Battle_Enum } from '../../../proxy/proto/BattleProto';

const { ccclass, property } = cc._decorator;

/**
 * 两种传参方式二选一
 * 1.type, value
 * 2.directNameTxt,directValue,directIconSource
 */
export interface IHeroAttrItemComponentData {
    /**属性类型 */
    type?: EAttrType_Battle_Enum;
    /**属性数值 */
    value?: number;
    /**属性类型文本颜色 */
    typeTxtColor?: cc.Color;
    /**属性类型文本大小 */
    typeTxtSize?: number;
    /**初始属性数值，为空是没有动画 */
    initValue?: number;
    /**属性数值前缀 */
    valuePrefix?: string;
    /**属性数值文本颜色 */
    valueTxtColor?: cc.Color;
    /**属性数值文本大小 */
    valueTxtSize?: number;
    /**是否显示图标，默认显示 */
    showAttrIcon?: boolean;
    /**是否显示属性名，默认显示 */
    showAttrName?: boolean;
    /**是否显示背景图，默认否 */
    showBackgroung?: boolean;
    /**是否使用缩略数字显示属性值，默认否 */
    formatValue?: boolean;
    // 附加属性值
    addValue?: number;
    // 附加属性只前缀
    addValuePrefix?: string;

    // 满足特殊需求，直接显示对应值
    /**特殊属性文本 */
    directNameTxt?: string;
    /**特殊属性值 */
    directValue?: number;
    /**特殊属性值后缀，主要用于百分比属性显示 */
    directValueSuffix?: string;
    /**特殊属性图标路径 */
    directIconSource?: string;


    /**保留几位小数点（需要使用label） */
    toFixed?: number

    est?:any
}

@ccclass
export class HeroAttrItemComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(cc.Label || MathLabel)
    attrValue: cc.Label | MathLabel = undefined;
    @property(cc.Label || MathLabel)
    addAttrValue: cc.Label | MathLabel = undefined;
    @property(GameSprite)
    iconSprite: GameSprite = undefined;
    @property(GameSprite)
    backgroung: GameSprite = undefined;
    @property(cc.Toggle)
    toggle_skip: cc.Toggle = undefined;
    

    public index: number;

    set data(data: IHeroAttrItemComponentData) {
        this.setData(data);
    }

    public setData(data: IHeroAttrItemComponentData): void {
        if (!data) return;

        console.log(data)

        let type = data.type;
        if (this.iconSprite && (type || data.directIconSource)) {
            let active = data.showAttrIcon ?? true;
            this.iconSprite.node.active = active;
            if (active && data.valuePrefix) {
                this.iconSprite.source = data.directIconSource ?? GeneralConfig.getAttrIcon(type);//getAttrIcon3
            }else{
                this.iconSprite.source = data.directIconSource ?? GeneralConfig.getAttrIcon(type);
            }
        }
        if (this.attrName && (type || data.directNameTxt)) {
            let active = data.showAttrName ?? true;
            this.attrName.node.active = active;
            if (active) {
                this.attrName.string = data.directNameTxt ?? GeneralConfig.getAttrName(type);
            }
            if (data.typeTxtColor) {
                this.attrName.node.color = data.typeTxtColor;
            }
            if (data.typeTxtSize) {
                this.attrName.fontSize = data.typeTxtSize;
            }
        }
        if (this.attrValue) {
            if (data.value != undefined || data.directValue) {
                let toFixed = data.toFixed ? data.toFixed : 0;
                let value = data.directValue ?? GeneralConfig.getAttrValue(type, data.value, toFixed);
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

        if (this.addAttrValue) {
            if (data.addValue) {
                let toFixed = data.toFixed ? data.toFixed : 0;
                let suffix = data.directValueSuffix ?? GeneralConfig.getAttrSuffix(type);
               
                let addValue = data.directValue ?? GeneralConfig.getAttrValue(type, data.addValue, toFixed);
                let addValuePrefix = data.addValuePrefix ?? "";
                let addValueStr = addValue.toString();
                if (!data.directValue && data.formatValue) {
                    addValueStr = NumberFormatUtils.formatNumStyle1(addValue);
                }
                this.addAttrValue.string = addValuePrefix + addValueStr + suffix;
            } else {
                this.addAttrValue.string = "";
            }
        }
        if (this.backgroung) {
            this.backgroung.node.active = data.showBackgroung ?? false;
        }
    }
}
