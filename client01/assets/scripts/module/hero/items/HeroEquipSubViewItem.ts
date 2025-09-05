/*
 * @Author: yg
 * @Date: 2022/04/22
 * @Description: 英雄装备子界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSpine } from "../../../extension/game/GameSpine";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ColorUtils } from "../../../extension/utils/ColorUtils";

const ITEM_COLOR_2_FRAME_PLUS = {
    "0": "",
    "1": "",
    "2": 'hero/ui/equipSpecialFrame/common_img_jskuang_1',
    "3": 'hero/ui/equipSpecialFrame/common_img_jskuang_2',
    "4": 'hero/ui/equipSpecialFrame/common_img_jskuang_3',
    "5": 'hero/ui/equipSpecialFrame/common_img_jskuang_4',
    "6": 'hero/ui/equipSpecialFrame/common_img_jskuang_5',
    "7": 'hero/ui/equipSpecialFrame/common_img_jskuang_6',
    "8": "",
};

const { ccclass, property } = cc._decorator;

export interface IHeroEquipSubViewItemData {
    euqipInfo: Equip_GameDef_S2C;
    selected: boolean;
    onClickItem: (uuid: string) => any;
}

@ccclass
export class HeroEquipSubViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(GameSpine)
    public selectedEffect: GameSpine = undefined;
    @property(MathLabel)
    public specialLevel: MathLabel = undefined;

    private _baseItem: BaseItem;

    public index: number;
    private _data: IHeroEquipSubViewItemData;

    public get data(): IHeroEquipSubViewItemData {
        return this._data;
    }

    public set data(data: IHeroEquipSubViewItemData) {
        this.setData(data);
    }

    public setData(data: IHeroEquipSubViewItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.touchEnable = true;
            this._baseItem.isShowNameLabel = false;
            this._baseItem.isShowNumLabel = false;
        }

        let euqipInfo = data.euqipInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: euqipInfo.code, uuid: euqipInfo.uuid, originData: euqipInfo });
        this._baseItem.loader = loader;
        this._baseItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
        this._baseItem.level.node.active = false;
        // this._baseItem.icon.node.y = 14;
        this.specialLevel.value = euqipInfo.level;

        this.specialLevel.node.color = euqipInfo.isAltar ? ColorUtils.hexToCCColor(0x69ef9b) : cc.Color.WHITE;

        this.selectedEffect.node.active = data.selected;
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClickItem(this.data.euqipInfo.uuid);
    }
}