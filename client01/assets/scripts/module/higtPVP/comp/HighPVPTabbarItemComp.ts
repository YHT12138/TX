import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";


const { ccclass, property } = cc._decorator;

export interface HighPVPTabbarItemCompData {
    isSelf: boolean,
    text: string
    choose: boolean
    index: number
    clickFun(index: number): Function
}

@ccclass
export class HighPVPTabbarItemComp extends cc.Component implements IListItem {

    index: number;
    @property(cc.Node)
    myNode: cc.Node = null;


    @property(GameLabel)
    title: GameLabel = null;

    @property(GameSprite)
    bg: GameSprite = null;


    private _data: HighPVPTabbarItemCompData = undefined;
    get data() {
        return this._data
    }

    set data(value: HighPVPTabbarItemCompData) {
        this._data = value;

        this.myNode.active = value.isSelf;
        this.title.string = value.text;
        if (value.choose) {
            this.bg.source = 'highPVP/ui/auto/renwu7_btn2_se'
        }
        else {
            this.bg.source = 'highPVP/ui/auto/renwu7_btn2'
        }
    }

    private _click() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data.index)
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._click, this)
    }


    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this)
    }
}
