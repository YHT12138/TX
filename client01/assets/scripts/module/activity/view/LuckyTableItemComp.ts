import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;



export interface LuckyTableItemCompData {
    info: IEntityData,
    index: number
}

@ccclass
export class LuckyTableItemComp extends BaseComponent {

    @property(BaseItem)
    item: BaseItem = undefined

    @property(GameSpine)
    showSpine: GameSpine = undefined


    @property(GameSprite)
    chooseFrame: GameSprite = undefined


    private _data: LuckyTableItemCompData = null
    get data() {
        return this._data
    }
    set data(value: LuckyTableItemCompData) {
        this.showSpine.node.active = false
        this.chooseFrame.node.active = false

        this._data = value
        this.item.data = this._data.info

    }



    chooseFunc() {
        this.chooseFrame.node.active = true

        let playShow = () => {
            this.showSpine.setAnimation(0, 'ui_fcdc_02', false)

            this.showSpine.setCompleteListener(() => {
                this.showSpine.node.active = false;
                this.showSpine.setCompleteListener(null)
            })
        }

        this.showSpine.node.active = true
        this.showSpine.node.scale = 0.95

        if (this.showSpine.isLoaded) {
            playShow();
        } else {
            this.showSpine.setLoadCompletedHandle(() => {
                this.showSpine.setLoadCompletedHandle(null);
                playShow();
            });
        }

        // PopMgr.Ins.show('播放特效')
    }


    /**隐藏选中 */
    hideCurChoose() {

        if (this.showSpine.node.active) this.showSpine.node.active = false
        if (this.chooseFrame.node.active) this.chooseFrame.node.active = false
    }


    onEnable() {
        this.hideCurChoose()

    }

    onDisable() {
        this.hideCurChoose()

    }














}