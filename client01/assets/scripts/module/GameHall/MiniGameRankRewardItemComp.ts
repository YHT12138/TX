import { BaseItem } from "../../component/ui/item/BaseItem";
import { IEntityData } from "../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;


export interface MiniGameRankRewardItemCompData {
    isPass: boolean;
    itemInfo: IEntityData

}


@ccclass
export class MiniGameRankRewardItemComp extends cc.Component {

    @property(cc.Node)
    getPass: cc.Node = null;

    @property(cc.Node)
    item: cc.Node = null;


    private _data: MiniGameRankRewardItemCompData = null;
    set data(value: MiniGameRankRewardItemCompData) {
        this._data = value;
        this.item.getComponent(BaseItem).data = value.itemInfo;
        this.getPass.opacity = value.isPass ? 255 : 0
    }

}
