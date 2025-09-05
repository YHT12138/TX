import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";


const { ccclass, property } = cc._decorator;

export interface ToyDetailPropertyData {
    lbName: string,
    lbCurNUm: number | string,
    icon?: string,
    lbColor?: string
}


@ccclass
export default class ToyDetailPropertyComp extends BaseComponent {

    @property(cc.Label)
    lbName = undefined;

    @property(cc.Label)
    lbCurNum = undefined;


    @property(GameSprite)
    icon = undefined


    //风物志和宠物都使用了该组件，修改需要兼容
    private _data: ToyDetailPropertyData = null;

    set data(value: ToyDetailPropertyData) {

        this._data = value

        this.lbName.string = this._data.lbName;
        this.lbCurNum.string = '+' + this._data.lbCurNUm;

        if (this.icon && this._data.icon) this.icon.source = this._data.icon

        if (!this._data.lbColor) return
        this.lbCurNum.node.color = (new cc.Color()).fromHEX(this._data.lbColor)
        this.lbName.node.color = (new cc.Color()).fromHEX(this._data.lbColor)

    }

    get data() {
        return this._data
    }


}
