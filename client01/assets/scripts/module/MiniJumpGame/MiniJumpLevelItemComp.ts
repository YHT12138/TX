import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";


const { ccclass, property } = cc._decorator;


export interface MiniJumpLevelItemCompData {

    curLevel: number,

    maxLevel: number

    onClick(MiniJumpLevelItemCompData: MiniJumpLevelItemCompData): Function,

    targetNum: number
}


@ccclass
export class MiniJumpLevelItemComp extends cc.Component {

    @property(cc.Label)
    label: cc.Label = null;


    @property(CommonButtonComponent)
    btn: CommonButtonComponent = null;


    private _data: MiniJumpLevelItemCompData = undefined

    get data() {
        return this._data
    }

    set data(va: MiniJumpLevelItemCompData) {
        this._data = va
        let level = NumberFormatUtils.formatToCNNum(va.curLevel)
        this.label.string = `突破第${level}关`

        if (va.maxLevel >= va.curLevel) {
            this.btn.string = '开始游戏'
            UIUtils.setGrey(this.btn.node, false);

        }
        else {
            this.btn.string = '未解锁'
            UIUtils.setGrey(this.btn.node, true);
        }



    }


    protected onEnable(): void {
        this.btn.node.on(cc.Node.EventType.TOUCH_END, this._click, this)
    }

    protected onDisable(): void {
        this.btn.node.off(cc.Node.EventType.TOUCH_END, this._click, this)

    }

    private _click() {
        if (this._data.onClick) {
            this._data.onClick(this._data)
        }

    }


}
