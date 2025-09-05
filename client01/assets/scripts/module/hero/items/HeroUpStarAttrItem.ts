/*
 * @Author: yg
 * @Date: 2022/07/27
 * @Description: 英雄升星子界面属性item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";

const { ccclass, property } = cc._decorator;

export interface IHeroUpStarAttrItemData {
    /**基础属性类型 */
    type: EAttrType_Battle_Enum;
    /**当前属性数值 */
    curValue: number;
    /**下一星属性数值 */
    nextValue: number;
    /**提升属性类型 */
    upAttrType: EAttrType_Battle_Enum;
    /**提升属性数值 */
    upValue: number;
    /**是否显示提升属性 */
    showUpGroup: boolean;
    /**提升属性前缀 */
    upValuePrefix?: string;
    /**是否显示背景图，默认否 */
    showBackgroung?: boolean;
    /**当前属性节点位置 */
    curValueNodePosX?: number;
    /**当前属性图标节点位置 */
    curIconNodePosX?: number;
    /**当前属性名节点位置 */
    curNameNodePosX?: number;
}

@ccclass
export class HeroUpStarAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    attrIcon: GameSprite = undefined;
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(MathLabel)
    attrCurValue: MathLabel = undefined;
    @property(MathLabel)
    attrUpValue: MathLabel = undefined;
    @property(GameSprite)
    backgroung: GameSprite = undefined;
    @property(cc.Node)
    upGroup: cc.Node = undefined;
    @property(MathLabel)
    attrNextValue: MathLabel = undefined;
    @property(GameSprite)
    arrowImg: GameSprite = undefined;


    public index: number;
    private _data: IHeroUpStarAttrItemData;

    public get data(): IHeroUpStarAttrItemData {
        return this._data;
    }

    public set data(data: IHeroUpStarAttrItemData) {
        this.setData(data);
    }

    public setData(data: IHeroUpStarAttrItemData): void {
        if (!data) return;
        this._data = data;

        let type = data.type;
        if (this.attrIcon) {
            this.attrIcon.source = GeneralConfig.getAttrIcon(type);
            if (data.curIconNodePosX != undefined) {
                this.attrIcon.node.x = data.curIconNodePosX;
            }
        }

        if (this.attrName) {
            this.attrName.string = GeneralConfig.getAttrName(type);
            if (data.curNameNodePosX != undefined) {
                this.attrName.node.x = data.curNameNodePosX;
            }
        }

        if (this.attrCurValue) {
            let value = GeneralConfig.getAttrValue(type, data.curValue, 0);
            NumberFormatUtils.formatNumStyleToMathValue(value, this.attrCurValue);
            if (data.curValueNodePosX != undefined) {
                this.attrCurValue.node.parent.x = data.curValueNodePosX;
            }
        }

        if (this.attrUpValue) {
            let upAttrType = data.upAttrType;
            let value = GeneralConfig.getAttrValue(upAttrType, data.upValue, 0);
            let prefix = (data?.upValuePrefix ?? '');
            let suffix = GeneralConfig.getAttrSuffix(upAttrType);
            this.attrUpValue.prefix = prefix;
            this.attrUpValue.suffix = suffix;
            this.attrUpValue.value = value;
        }

        if (this.attrNextValue) {
            let value = GeneralConfig.getAttrValue(type, data.nextValue, 0);
            NumberFormatUtils.formatNumStyleToMathValue(value, this.attrNextValue);
            this.attrNextValue.node.active = data.showUpGroup;
        }

        if (this.backgroung) {
            this.backgroung.node.active = data.showBackgroung ?? false;
        }

        if (this.upGroup) {
            this.upGroup.active = data.showUpGroup;
        }

        if (this.arrowImg) {
            this.arrowImg.node.active = data.showUpGroup;
        }
    }
}