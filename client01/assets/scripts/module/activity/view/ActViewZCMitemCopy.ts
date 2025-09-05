import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import {ActViewZCM} from "../view/ActViewZCM";


const {ccclass, property} = cc._decorator;

export interface ActViewZCMitemData {
    lb_name: string,
    lb_num: string,
}

@ccclass
export default class ActViewZCMitemCopy extends BaseComponent {
    @property(GameLabel)
    public item_name: GameLabel = undefined;
    @property(GameLabel)
    public item_num: GameLabel = undefined;

    private _data: ActViewZCMitemData = null;
    private _dirty = false;
    public index = 0;

    get data() {
        return this._data;
    }

    private _timerList: List<number> = new List<number>();

    onEnable() {
    }

    onDisable() {
    }

    set data(value: ActViewZCMitemData) {
        this._data = value;
        this.dataChange();
    }

    private dataChange() {
        let data = this.data;
        if (data) {
            this.item_name.string = data.lb_name;
            this.item_num.string = data.lb_num;
        }
    }
}
