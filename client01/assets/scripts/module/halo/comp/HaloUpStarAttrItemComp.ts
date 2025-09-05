import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";


const { ccclass, property } = cc._decorator;

export interface HaloUpStarAttrItemCompData {


    iconSource: string,
    iconName: string,
    midString: string,
    endNum: number,

    addNum?:number,

    /**后缀 */
    suffix: string

    needHide?: boolean

}

@ccclass
export class HaloUpStarAttrItemComp extends cc.Component implements IListItem {


    @property(cc.Node)
    showNode: cc.Node = null;

    @property(GameSprite)
    arrIcon: GameSprite = null;

    @property(GameLabel)
    arrName: GameLabel = null;

    
    @property(GameLabel)
    arrAdd: GameLabel = null;

    @property(GameRichText)
    midShowLb: GameRichText = null;

    @property(MathLabel)
    endNum: MathLabel = null;

    index

    private _data: HaloUpStarAttrItemCompData = undefined;
    get data() {
        return this._data;
    }

    set data(value: HaloUpStarAttrItemCompData) {
        this._data = value;
        if (this.midShowLb) {

            this.midShowLb.string = value.midString;
        }
        if (this.arrIcon) {
            if (value.iconSource) {
                this.arrIcon.source = value.iconSource;
                this.arrIcon.node.active = true;
            }
            else {
                this.arrIcon.node.active = false;

            }
        }

        this.arrName.string = value.iconName;
        if (this._data.needHide) {
            this.endNum.node.active = false;
            if (this.showNode) this.showNode.active = false;
        }
        else {
            this.endNum.node.active = true;
            this.endNum.value = value.endNum;
            if (this.showNode) this.showNode.active = true;

        }
        if(this.data.addNum != 0){
            this.arrAdd.node.active = true;
            this.arrAdd.string = `+${this.data.addNum}`;
        }else{
            this.arrAdd.node.active = false;
        }

        this.endNum.suffix = value.suffix;
    }




}
