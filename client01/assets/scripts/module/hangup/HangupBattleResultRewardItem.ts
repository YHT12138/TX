import { BaseComponent } from "../../extension/components/BaseComponent";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { IListItem } from "../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { GameSprite } from "../../extension/game/GameSprite";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";

const { ccclass, property, menu } = cc._decorator;

@ccclass
export class HangupBattleResultRewardItem extends BaseComponent implements IListItem {

    @property(cc.Node)
    item: cc.Node = undefined;
    
    _start: boolean = false;

    _data?: IEntityDataLoader = undefined;

    public index: number = 0;

    onLoad() {
    }

    start() {

        this._start = true;
        this.updateIcon();
    }
    
    set data(data: IEntityDataLoader) {
        this._data = data;
        this.updateIcon();
    }

    get data(): IEntityDataLoader {
        return this._data;
    }

    updateIcon() {

        if (this._start && this._data) {
            this.item.getComponent(BaseItem).data = this._data;
        }
    }
}