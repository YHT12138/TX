import { EightDiagramItemLO } from "../../../config/EightDiagramItemLO";
import { GameSprite } from "../../../extension/game/GameSprite";
import { SItem_EightDiagram_S2C } from "../../../proxy/proto/EightDiagramProto";
import { EightDiagramModule } from "../EightDiagramModule";

const { ccclass, property } = cc._decorator;


export interface EightDBagItemData {
    itemData: SItem_EightDiagram_S2C,
    clickFun(index: number): Function,
    /**从0开始 */
    index: number,

}


@ccclass
export class EightDBagItem extends cc.Component {

    @property(GameSprite)
    icon: GameSprite = null;


    private _data: EightDBagItemData = undefined;

    get data() {
        return this._data;
    }

    set data(value: EightDBagItemData) {
        this._data = value;
        if (value.itemData) {
            this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);
            let itemInfo = EightDiagramItemLO.get(value.itemData.code);
            this.icon.source = EightDiagramModule.Ins.getEightDAuto2Source(itemInfo.img);
            if (EightDiagramModule.Ins.isItemPre(this._data?.itemData)) {
                this.icon.node.active = false;
            }
            else {
                this.icon.node.active = true;
            }
        }
        else {
            this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
            this.icon.node.active = false;
        }
        this.icon.scale = 0.64;
    }


    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
    }

    //道具使用
    private _click() {
        if (this._data.itemData) {
            if (this._data.clickFun) {
                this._data.clickFun(this._data.index);
            }
        }
    }
}
