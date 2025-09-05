import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-08 16:24:23
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:33:16
 */
const { ccclass, property } = cc._decorator;

@ccclass
export class ActView333Component extends BaseComponent {

    @property(GameSprite)
    img_bg: GameSprite = undefined
    @property(BaseItem)
    baseitem: BaseItem = undefined
    @property(GameSprite)
    img_chose: GameSprite = undefined

    private _data
    set data(data: any) {
        this._data = data
        this.updateWhenDataChange()
    }
    get data() {
        return this._data
    }

    updateWhenDataChange() {
        this.baseitem.data = this._data.reward
        switch (this.data.status) {
            case REWARD_STATUS.UNAVAILABLE:
                this.img_bg.source = `activity/ui/huodong_img_qdk1.png`
                UIUtils.setGrey(this.baseitem.node, false)
                this.img_chose.node.active = false
                break;
            case REWARD_STATUS.AVAILABLE:
            case REWARD_STATUS.CANBUY:
                this.img_bg.source = `activity/ui/huodong_img_qdk2.png`
                UIUtils.setGrey(this.baseitem.node, false)
                this.img_chose.node.active = false
                break;
            case REWARD_STATUS.RECEIVED:
                this.img_bg.source = `activity/ui/huodong_img_qdk0.png`
                UIUtils.setGrey(this.baseitem.node, true)
                this.img_chose.node.active = true
                break;
        }
    }
}