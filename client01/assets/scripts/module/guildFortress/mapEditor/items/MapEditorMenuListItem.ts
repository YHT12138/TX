/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";

const { ccclass, property } = cc._decorator;

export interface IMapEditorMenuListItemData {
    btnName: string;
    onClick: () => any;
}

@ccclass
export class MapEditorMenuListItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public btnName: cc.Label = undefined;
    @property(GameButton)
    public btn: GameButton = undefined;


    public index: number;
    private _data: IMapEditorMenuListItemData;

    public get data(): IMapEditorMenuListItemData {
        return this._data;
    }

    public set data(data: IMapEditorMenuListItemData) {
        this.setData(data);

        this.btnName.string = data.btnName;
    }

    public setData(data: IMapEditorMenuListItemData): void {
        if (!data) return;
        this._data = data;
    }

    public onEnable(): void {
        this.btn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.btn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick();
    }
}