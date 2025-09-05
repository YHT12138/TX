import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { ToyMakerGroupData } from "../../toyMaker/ToyMakerPreGroupComp";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-06 22:22:37
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 22:26:35
 */
export interface ActRewardPreviewComponentData {
    list: any[],
    title: string,
}


const { ccclass, property } = cc._decorator
@ccclass
export class ActRewardPreviewComponent extends BaseComponent implements IListItem {
    @property(cc.RichText)
    title: cc.RichText = undefined


    @property(ListView)
    list: ListView = undefined

    private _data: ActRewardPreviewComponentData
    index: number;

    set data(data: ActRewardPreviewComponentData) {
        this._data = data;
        this.onDataUpdate(data);
    }
    get data() {
        return this._data;
    }


    public onDataUpdate(data: ActRewardPreviewComponentData) {
        this.title.string = this.data.title
        this.list.dataProvider = data.list
    }

}
