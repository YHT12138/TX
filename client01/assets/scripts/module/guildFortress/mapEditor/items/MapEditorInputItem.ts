/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

export interface IMapEditorInputItemData {
    title: string;
    defaultValue: string;
}

@ccclass
export class MapEditorInputItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public title: cc.Label = undefined;
    @property(cc.EditBox)
    public input: cc.EditBox = undefined;


    public index: number;
    private _data: IMapEditorInputItemData;

    public get data(): IMapEditorInputItemData {
        return this._data;
    }

    public set data(data: IMapEditorInputItemData) {
        this.setData(data);
    }

    public setData(data: IMapEditorInputItemData): void {
        if (!data) return;
        this._data = data;

        this.title.string = data.title;
        this.input.string = data.defaultValue;
    }
}