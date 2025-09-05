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

export interface IHeroUpSoulJadeAttrItemData {
    /**基础属性类型 */
    type: EAttrType_Battle_Enum;
    /**当前属性数值 */
    curValue: number;
    /**下一星属性数值 */
    nextValue: number;
    /**是否显示提升属性 */
    showUpGroup: boolean;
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
export class HeroUpSoulJadeAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    attrIcon: GameSprite = undefined;
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(MathLabel)
    attrCurValue: MathLabel = undefined;
    @property(GameSprite)
    backgroung: GameSprite = undefined;
    @property(MathLabel)
    attrNextValue: MathLabel = undefined;
    @property(GameSprite)
    arrowImg: GameSprite = undefined;


    public index: number;
    private _data: IHeroUpSoulJadeAttrItemData;

    public get data(): IHeroUpSoulJadeAttrItemData {
        return this._data;
    }

    public set data(data: IHeroUpSoulJadeAttrItemData) {
        this.setData(data);
    }

    public setData(data: IHeroUpSoulJadeAttrItemData): void {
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

        if (this.attrNextValue) {
            let value = GeneralConfig.getAttrValue(type, data.nextValue, 0);
            NumberFormatUtils.formatNumStyleToMathValue(value, this.attrNextValue);
            this.attrNextValue.node.active = data.showUpGroup;
        }

        if (this.backgroung) {
            this.backgroung.node.active = data.showBackgroung ?? false;
        }


        if (this.arrowImg) {
            this.arrowImg.node.active = data.showUpGroup;
        }
    }
}