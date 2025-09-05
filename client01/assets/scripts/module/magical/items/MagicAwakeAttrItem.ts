import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;


export interface MagicAwakeAttrItemData {
    type?: number,

    rightNum?: number,

    leftNum?: number

    forceName?: string,
    forceLeftDes?: string
    forceRightDes?: string

    /**右边数值前缀 */
    rightPreStr?: string
}


@ccclass
export class MagicAwakeAttrItem extends cc.Component implements IListItem {

    index: number;

    @property(GameSprite)
    icon: GameSprite = null;

    @property(GameLabel)
    leftName: GameLabel = null;

    @property(GameLabel)
    leftNum: GameLabel = null;

    @property(GameLabel)
    rightNum: GameLabel = null;


    private _data: MagicAwakeAttrItemData = undefined;
    get data() {
        return this._data;
    }
    set data(value: MagicAwakeAttrItemData) {
        this._data = value;
        if (this._data.forceName) {
            this.leftName.string = this._data.forceName;
        }
        else {
            this.leftName.string = GeneralConfig.getAttrName(this._data.type);
        }
        let pre = this._data.rightPreStr ?? '';

        if (this._data.forceRightDes) {
            this.rightNum.string = pre + this._data.forceRightDes;
        }
        else {
            this.rightNum.string = pre + GeneralConfig.getAttrValueStr(this._data.type, this._data.rightNum);
        }
        if (this.icon) {
            if (this._data.type) {
                this.icon.source = GeneralConfig.getAttrIcon(this._data.type);
                this.icon.node.active = true;
            }
            else {
                this.icon.node.active = false;
            }
        }

        if (this.leftNum) {
            if (this._data.forceLeftDes) {
                this.leftNum.string = this._data.forceLeftDes;
            }
            else {
                this.leftNum.string = GeneralConfig.getAttrValueStr(this._data.type, this._data.leftNum);
            }
        }

    }

}
