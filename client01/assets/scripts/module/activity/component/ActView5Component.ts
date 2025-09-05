/*
 * @Descripttion: 主线关卡战令活动
 * @version: 
 * @Author: yf
 * @Date: 2022-07-01 10:29:42
 * @LastEditors: yf
 * @LastEditTime: 2022-07-01 22:59:45
 */
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { SelectFilterItemDataComponent } from "../../bag/view/SelectFilterItemDataComponent";
import { ActivityDataItem } from "../base/ActivityDataItem";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView5Component extends BaseComponent {
    @property(GameSprite)
    img_bg: GameSprite = undefined
    @property(ScrollerListComponent)
    gp_rewards_free: ScrollerListComponent<ActivityDataItem> = undefined
    @property(GameButton)
    btn_get: GameButton = undefined
    @property(cc.Label)
    lb_id: cc.Label = undefined
    @property(ScrollerListComponent)
    gp_rewards_buy: ScrollerListComponent<ActivityDataItem> = undefined

    private _data: ActivityDataItem
    private _dirty = false
    public index = 0
    set data(data: any) {
        this._data = data
        this._dirty = true
        this.updateWhenDataChange()
    }
    get data() {
        return this._data
    }


    protected onEnable(): void {
        this.gp_rewards_free.setItemComponent(SelectFilterItemDataComponent)
        this.gp_rewards_buy.setItemComponent(SelectFilterItemDataComponent)
        this.btn_get.addListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected onDisable(): void {
        this.btn_get.removeListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected update(dt: number): void {
        if (this._dirty) {
            this._dirty = false
            this.updateWhenDataChange()
        }
    }

    updateWhenDataChange() {

        let freeRewards = []
        this.data.ext.rewards.forEach(e => {
            freeRewards.push({
                vo: {
                    type: e[0],
                    code: e[1],
                    num: e[2]
                },
                effect: (this._data.ext.status == REWARD_STATUS.AVAILABLE) ? ResPathUtils.getNewUIEffectPath("ui_wupinkuang") : "",
                choseSource: this._data.ext.status == REWARD_STATUS.RECEIVED ? "resources/ui/common/btn/common_btn_gou.png" : "",
                setBlack: this._data.ext.status == REWARD_STATUS.RECEIVED,
                chosen: this._data.ext.status == REWARD_STATUS.RECEIVED
            })
        })
        this.gp_rewards_free.dataProvider = freeRewards

        let payRewards = []
        this.data.rewards.forEach(e => {
            let img = ""
            if (this._data.status == REWARD_STATUS.RECEIVED) {
                img = "resources/ui/common/btn/common_btn_gou.png"
            } else if (!this.data.ext.isPurchase) {
                img = "activity/ui/5/btn_icon_lock.png"
            }
            payRewards.push({
                vo: {
                    type: e[0],
                    code: e[1],
                    num: e[2]
                },
                effect: (this._data.status == REWARD_STATUS.AVAILABLE) ? ResPathUtils.getNewUIEffectPath("ui_wupinkuang") : "",
                choseSource: img,
                setBlack: this._data.status == REWARD_STATUS.RECEIVED,
                chosen: !!img
            })
        })
        this.gp_rewards_buy.dataProvider = payRewards
        this.lb_id.string = this.data.id + ""

        if (this.data.status == REWARD_STATUS.AVAILABLE || this.data.ext.status == REWARD_STATUS.AVAILABLE) {
            this.btn_get.node.active = true
        } else {
            this.btn_get.node.active = false
        }

        if (this.data.ext.status == REWARD_STATUS.AVAILABLE || this.data.ext.status == REWARD_STATUS.RECEIVED) {
            this.img_bg.source = `activity/ui/5/tgzl_img_lbk1.png`
        } else {
            this.img_bg.source = `activity/ui/5/tgzl_img_lbk2.png`
        }
    }

    private _onBtnTap() {
        if (this.data.btnFunc) {
            this.data.btnFunc(this._data)
        }
    }
}