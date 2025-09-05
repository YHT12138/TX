import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { BattlePathUtils } from "../../utils/BattlePathUtils";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleBuffIcon")
export class BattleBuffIcon extends BaseComponent implements IListItem {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(cc.Label)
    level: cc.Label = undefined;

    @property
    _buffType: number = 0;

    _start: boolean = false;

    _data?: any = undefined;

    public index: number = 0;


    onLoad() {

    }

    start() {

        this._start = true;
        this.updateID();
    }

    set data(data: any) {
        this._data = data;
        this.updateID();
    }

    get data(): any {
        return this._data;
    }

    set stack(value: number) {
        if (value > 1) {
            this.level.string = `${value}`
        } else {
            this.level.string = ""
        }
    }


    updateID() {

        if (this._start && this._data) {
            if (this._data.type != this._buffType) {
                this._buffType = this._data.type;
                let path = "";
                if (this._data.config) {
                    path = BattlePathUtils.getBuffIcon(this._data.config.icon);
                }
                this.icon.source = path
            }
        }
    }
}