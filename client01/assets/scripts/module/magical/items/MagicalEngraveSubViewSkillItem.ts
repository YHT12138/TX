/*
 * @Author: yg
 * @Date: 2022/08/24
 * @Description: 武器刻印子界面技能书item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { IEntityData } from "../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

export interface IMagicalEngraveSubViewSkillItemData {
    id: number;
    itemData: IEntityData;
    select: boolean;
    index: number;
    onClickItem: (index: number) => any;
}

@ccclass
export class MagicalEngraveSubViewSkillItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(GameSpine)
    public selectSpine: GameSpine = undefined;

    public index: number;
    private _data: IMagicalEngraveSubViewSkillItemData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        return this._baseItem;
    }

    public get data(): IMagicalEngraveSubViewSkillItemData {
        return this._data;
    }

    public set data(data: IMagicalEngraveSubViewSkillItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalEngraveSubViewSkillItemData): void {
        if (!data) return;
        this._data = data;

        this.selectSpine.node.active = data.select;
        this.baseItem.data = data.itemData;
        UIUtils.setGrey(this.baseItemNode, data.itemData.num <= 0);
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClickItem(this.data.index);
    }
}