/*
 * @Author: yg
 * @Date: 2023/06/19
 * @Description: 护身符合成自选属性item
 */

import { IListItem } from "../../component/ui/list/ListView";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { HeroAttrItemComponent } from "../common/component/HeroAttrItemComponent";

const { ccclass, property } = cc._decorator;

export interface IRuneCombineCustomAttrItemData {
    id: number;
    selected: boolean;
    attrType: EAttrType_Battle_Enum;
    attrValue: number;
    onClick: (id: number) => any;
}

@ccclass
export class RuneCombineCustomAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public selectBg: GameSprite = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;
    @property(HeroAttrItemComponent)
    public attrItem: HeroAttrItemComponent = undefined;


    public index: number;
    private _data: IRuneCombineCustomAttrItemData;

    public get data(): IRuneCombineCustomAttrItemData {
        return this._data;
    }

    public set data(data: IRuneCombineCustomAttrItemData) {
        this.setData(data);
    }

    public setData(data: IRuneCombineCustomAttrItemData): void {
        if (!data) return;
        this._data = data;

        this.selectImg.node.active = data.selected;
        this.attrItem.data = { type: data.attrType, value: data.attrValue, valuePrefix: '+', toFixed: 2 };
    }

    public onEnable(): void {
        this.selectBg.node.on(cc.Node.EventType.TOUCH_END, this._onSelectBgClick, this);
    }

    public onDisable(): void {
        this.selectBg.node.off(cc.Node.EventType.TOUCH_END, this._onSelectBgClick, this);
    }

    private _onSelectBgClick(): void {
        let data = this.data;
        if (data) {
            data.onClick?.(data.id);
        }
    }
}