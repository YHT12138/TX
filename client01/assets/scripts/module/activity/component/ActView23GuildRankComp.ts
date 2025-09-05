
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

export interface ActView23GuildRankCompData {
    name: string,
    num: string
}

@ccclass
export class ActView23GuildRankComp extends BaseComponent implements IListItem {
    public index = undefined


    private _data: ActView23GuildRankCompData = undefined
    set data(value: ActView23GuildRankCompData) {
        this._data = value
        this.name_23.string = value.name
        this.num_23.string = value.num
    }


    @property(cc.Label)
    name_23: cc.Label = null;

    @property(cc.Label)
    num_23: cc.Label = null;




}
