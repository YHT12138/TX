import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { SelectFilterItemDataComponent } from "../../bag/view/SelectFilterItemDataComponent";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-08 16:24:23
 * @LastEditors: yf
 * @LastEditTime: 2021-12-23 10:15:21
 */
const { ccclass, property } = cc._decorator;

@ccclass
export class ActView303Component extends BaseComponent {

    @property(GameSprite)
    img_bg: GameSprite = undefined
    @property(BaseItem)
    baseitem: BaseItem = undefined
    @property(GameSprite)
    img_receive: GameSprite = undefined
    @property(GameButton)
    btn_get: GameButton = undefined
    @property(cc.Label)
    lb_id: cc.Label = undefined
    @property(GameSpine)
    sp_get: GameSpine = undefined
    @property(ScrollerListComponent)
    gp_rewards: ScrollerListComponent<ActivityDataItem> = undefined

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
        this.gp_rewards.setItemComponent(SelectFilterItemDataComponent)
        this.btn_get.addListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
    }

    protected onDisable(): void {
        this.btn_get.removeListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
    }

    protected update(dt: number): void {
        if (this._dirty) {
            this._dirty = false
            this.updateWhenDataChange()
        }
    }

    updateWhenDataChange() {
        this.baseitem.data = {
            type: this._data.ext.reward[0],
            code: this._data.ext.reward[1],
            num: this._data.ext.reward[2],
        }
        UIUtils.setGrey(this.baseitem.node, this.data.ext.status == REWARD_STATUS.RECEIVED)
        let payRewards = []
        this.data.rewards.forEach(e => {
            payRewards.push({
                vo: {
                    type: e[0],
                    code: e[1],
                    num: e[2]
                },
                effect: (e[3] && this._data.status != REWARD_STATUS.RECEIVED) ? "spine/ui/common_xuanshangmilingkb/common_xuanshangmilingkb" : "",
                choseSource: "",
                setGrey: this._data.status == REWARD_STATUS.RECEIVED,
                chosen: this._data.status == REWARD_STATUS.RECEIVED
            })
        })
        this.gp_rewards.dataProvider = payRewards
        switch (this.data.ext.status) {
            case REWARD_STATUS.UNAVAILABLE:
                this.lb_id.string = this.data.id + ""
                this.sp_get.node.active = false
                this.img_receive.node.active = false
                this.btn_get.blockClickEvent = true
                break;
            case REWARD_STATUS.AVAILABLE:
                this.lb_id.string = ""
                this.sp_get.node.active = true
                this.sp_get.source = `spine/ui/common_xuanshangmilinglq/common_xuanshangmilinglq`
                this.sp_get.play("common_xuanshangmilinglq", true)
                this.img_receive.node.active = false
                this.btn_get.blockClickEvent = false
                break;
            case REWARD_STATUS.RECEIVED:
                this.img_receive.node.active = true
                this.btn_get.blockClickEvent = true
                switch (this.data.status) {
                    case REWARD_STATUS.UNAVAILABLE:
                        this.lb_id.string = this.data.id + ""
                        this.sp_get.node.active = false
                        break;
                    case REWARD_STATUS.AVAILABLE:
                        this.lb_id.string = ""
                        this.sp_get.node.active = true
                        this.sp_get.source = `spine/ui/common_xuanshangmilinglq/common_xuanshangmilinglq`
                        this.sp_get.play("common_xuanshangmilinglq", true)
                        this.btn_get.blockClickEvent = false
                        break;
                    case REWARD_STATUS.RECEIVED:
                        this.lb_id.string = this.data.id + ""
                        this.sp_get.node.active = false
                        break;
                    case REWARD_STATUS.GO_RECHARGE:
                        this.lb_id.string = this.data.id + ""
                        this.sp_get.node.active = false
                        break;
                }
                break;
        }

        if (this.data.ext.status == REWARD_STATUS.AVAILABLE || this.data.ext.status == REWARD_STATUS.RECEIVED) {
            this.img_bg.source = `activity/ui/303/xsml_img_liebiaotiao2.png`
        } else {
            this.img_bg.source = `activity/ui/303/xsml_img_liebiaotiao.png`
        }
    }

    onBtnTap() {
        if (this.data.btnFunc) {
            this.data.btnFunc(this._data)
        }
    }
}