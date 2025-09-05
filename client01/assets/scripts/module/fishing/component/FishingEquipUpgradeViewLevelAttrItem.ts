/*
 * @Author: yg
 * @Date: 2023/03/07
 * @Description: 渔具升级属性item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IFishingEquipUpgradeViewLevelAttrItemData {
    showItemBg: boolean;
    showArrow: boolean;
    showMaxLevelTips: boolean;
    attrType: number;
    attrCurValue: number;
    attrNextValue: number;
}

@ccclass
export class FishingEquipUpgradeViewLevelAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Label)
    public attrName: cc.Label = undefined;
    @property(cc.Label)
    public attrCurValue: cc.Label = undefined;
    @property(cc.Label)
    public attrNextValue: cc.Label = undefined;
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;
    @property(cc.Label)
    public maxLevelTips: cc.Label = undefined;


    public index: number;
    private _data: IFishingEquipUpgradeViewLevelAttrItemData;

    public get data(): IFishingEquipUpgradeViewLevelAttrItemData {
        return this._data;
    }

    public set data(data: IFishingEquipUpgradeViewLevelAttrItemData) {
        this.setData(data);
    }

    public setData(data: IFishingEquipUpgradeViewLevelAttrItemData): void {
        if (!data) return;
        this._data = data;

        let type = data.attrType;
        this.attrName.string = GeneralConfig.getFishingAttrName(type);
        this.attrCurValue.string = GeneralConfig.getFishingAttrValue(type, data.attrCurValue ?? 0, 2) + GeneralConfig.getAttrSuffix(type);
        this.attrNextValue.string = GeneralConfig.getFishingAttrValue(type, data.attrNextValue ?? 0, 2) + GeneralConfig.getAttrSuffix(type);
        this.arrowImg.node.active = data.showArrow;
        this.maxLevelTips.node.active = data.showMaxLevelTips;
        this.attrNextValue.node.active = !data.showMaxLevelTips;
        this.itemBg.node.active = data.showItemBg;
    }
}