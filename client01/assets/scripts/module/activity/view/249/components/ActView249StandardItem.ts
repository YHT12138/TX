import { BaseItem } from "../../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView249StandardItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public reward: cc.Node = undefined;
    @property(GameSprite)
    public gp_reward_gou: GameSprite = undefined;

    private _baseItem: BaseItem;
    public index: number = 0;

    private _data: any;
    get data() {
        return this._data;
    }

    set data(value) {
        this.setData(value)
    }

    public setData(data) {
        if (!data) return;
        this._data = data;
        this._baseItem = this.reward.getComponent(BaseItem);
        let itemData: IEntityData = {
            type: this.data.type,
            code: this.data.code,
            num: this.data.num
        }
        let loader = EntityDataLoader.Ins.getDataLoader(itemData);
        this._baseItem.loader = loader;
        if (this.data.status == REWARD_STATUS.RECEIVED) {
            this.gp_reward_gou.node.active = true;
        } else {
            this.gp_reward_gou.node.active = false;
        }
    }
}