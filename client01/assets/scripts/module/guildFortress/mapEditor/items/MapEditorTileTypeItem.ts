/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { MapEditorTileType } from "../types/MapEditorModuleEnum";
import { MapEditoUtils } from "../utils/MapEditoUtils";

const { ccclass, property } = cc._decorator;

export interface IMapEditorTileTypeItemData {
    type: MapEditorTileType;
    selected: boolean;
    onClick: (type: MapEditorTileType) => any;
}

@ccclass
export class MapEditorTileTypeItem extends BaseComponent implements IListItem {
    @property(GameButton)
    public btn: GameButton = undefined;
    @property(cc.Label)
    public label: cc.Label = undefined;


    public index: number;
    private _data: IMapEditorTileTypeItemData;

    public get data(): IMapEditorTileTypeItemData {
        return this._data;
    }

    public set data(data: IMapEditorTileTypeItemData) {
        this.setData(data);
    }

    public setData(data: IMapEditorTileTypeItemData): void {
        if (!data) return;
        this._data = data;

        this.label.string = MapEditoUtils.getTileTypeName(data.type);
        if (data.selected) {
            this.node.color = new cc.Color(255, 255, 255);
        } else {
            this.node.color = new cc.Color(140, 140, 140);
        }
    }

    public onEnable(): void {
        this.btn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.btn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data.type);
    }
}