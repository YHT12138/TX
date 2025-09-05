import { IListItem } from "../../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface ActView249LevelCompData {
    level: number,
    rewards: any,
    index: number
}

@ccclass
export class ActView249LevelComp extends BaseComponent implements IListItem {
    @property(GameSprite)
    public init_snowMan: GameSprite = undefined;
    @property(GameLabel)
    public lb_init_level: GameLabel = undefined;
    @property(GameSprite)
    public target_snowMan: GameSprite = undefined;
    @property(GameLabel)
    public lb_target_level: GameLabel = undefined;
    @property(GameSprite)
    public reward_snowMan: GameSprite = undefined;
    @property(GameLabel)
    public lb_reward_num: GameLabel = undefined;
    @property(GameSprite)
    public img_bg: GameSprite = undefined;

    private _data: ActView249LevelCompData = undefined;
    private _dirty = false
    public index: number;
    get data() {
        return this._data;
    }

    set data(value: ActView249LevelCompData) {
        this._data = value;
        this._dirty = true
        this.dataChanged();
    }

    dataChanged() {
        let data = this._data;
        this.index = data.index;
        let level = data.level;
        {
            this.init_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level}.png`;
            this.lb_init_level.string = i18n(`Lv.${level}`);
            this.target_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level + 1}.png`;
            this.lb_target_level.string = i18n(`Lv.${level + 1}`);
            this.img_bg.node.active = (this.index % 2 != 0)
        }
        {
            let itemData: IEntityData = {
                type: data.rewards[0][0],
                code: data.rewards[0][1],
                num: data.rewards[0][2]
            }
            let loader = EntityDataLoader.Ins.getDataLoader(itemData);
            this.lb_reward_num.string = i18n(`${data.rewards[0][2]}`);
            this.reward_snowMan.source = loader.icon
        }
    }
}