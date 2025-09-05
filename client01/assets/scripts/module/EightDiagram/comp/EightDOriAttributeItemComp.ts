

import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";

const { ccclass, property } = cc._decorator;

export interface EightDOriAttributeViewData {
    left: string

    hpNum: number

    actNum: number

    fightNum: number

    index: number

}

@ccclass
export class EightDOriAttributeItemComp extends cc.Component implements IListItem {

    index: number;
    @property(GameLabel)
    leftLb: GameLabel = null;

    @property(cc.Node)
    bg: cc.Node = null;

    @property(GameLabel)
    hpNum: GameLabel = null;
    @property(GameLabel)
    actNum: GameLabel = null;



    private _data: EightDOriAttributeViewData = undefined;
    get data() {
        return this._data;
    }
    set data(value: EightDOriAttributeViewData) {
        this._data = value;
        this.leftLb.string = value.left;
        this.hpNum.string = `${value.hpNum}`;
        this.actNum.string = `${value.actNum}`;;
        this.bg.active = this._data.index % 2 == 1;
    }

}
