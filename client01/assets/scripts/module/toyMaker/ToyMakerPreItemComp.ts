import { BaseItem } from "../../component/ui/item/BaseItem";
import { ITEM_COLOR_2_FRAME } from "../../core/constant/ClientEnum";
import { GameSprite } from "../../extension/game/GameSprite";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface ToyMakerPreItemData {
    type: number,
    code: number,
    num?: number,
}


@ccclass
export default class ToyMakerPreItemComp extends cc.Component {


    @property(BaseItem)
    item: BaseItem = undefined

    @property(GameSprite)
    frame?: GameSprite = undefined;
    @property(cc.Label)
    itemName?: cc.Label = undefined;


    private _data: ToyMakerPreItemData;
    set data(data: ToyMakerPreItemData) {
        this.setData(data);
    }
    get data(): ToyMakerPreItemData {
        return this._data;
    }

    public setData(data: ToyMakerPreItemData) {
        this._data = data
        this.item.isShowNameLabel = true;
        this.item.touchEnable = true
        let loader = EntityDataLoader.Ins.getDataLoader(data);
        let source = ITEM_COLOR_2_FRAME[loader.color]
        this.frame.source = source
        this.frame.scale = 1.3
        this.item.loader = loader
        this.itemName.string = loader.name
    }

}