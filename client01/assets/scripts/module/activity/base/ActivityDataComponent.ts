import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { REWARD_STATUS, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityDataItem } from "./ActivityDataItem";

const { ccclass, property } = cc._decorator;


@ccclass
export class ActivityDataComponent extends ListItemRenderComponent<ActivityDataItem> {

    @property(CommonButtonComponent)
    btn_operate: CommonButtonComponent = undefined

    onEnable() {
        if (this.btn_operate)
            this.btn_operate.addListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
    }
    onDisable() {
        if (this.btn_operate)
            this.btn_operate.removeListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
    }

    dataChanged() {
        super.dataChanged()
        this.updateBtn()
    }

    lb_title() {
        return { string: i18n(this.data?.title) }
    }

    lb_tip() {
        return { string: i18n(this.data?.tip) }
    }

    lb_tip_cur() {
        if (this.data?.key || this.data?.key == 0) {
            return { string: this.data?.key }
        } else
            return { string: `` }
    }

    lb_tip_max() {
        if (this.data?.max)
            return { string: `/${this.data?.max}` }
        else
            return { string: `` }

    }


    sprite_cost() {
        if (this._data?.costIcon) {
            return { source: this.data.costIcon }
        }
        else {
            return { source: '' }
        }

    }

    num_cost() {
        if (this._data?.costNum) {
            return { string: this.data.costNum }
        }
        else {
            return { string: '' }
        }

    }



    rewardsLit() {
        return { dataProvider: GeneralConfig.convertRewardList(this.data.rewards) }
    }

    img_bg() {
        return { source: this.data.bg || 'activity/ui/huodong_img_liebiao' }
    }

    updateBtn() {
        if (!this.btn_operate) return
        // UIUtils.setGrey(this.btn_operate.node, this.data.status == REWARD_STATUS.UNAVAILABLE
        //     || this.data.status == REWARD_STATUS.UNAVAILABLE_BUY)
        switch (this.data.status) {
            case REWARD_STATUS.UNAVAILABLE: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("未完成")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }
                this.btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.RECEIVED: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("已领取")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.CANBUY: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("兑 换")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.HASBUY: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("已兑换")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.GO_RECHARGE: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("充 值")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.UNAVAILABLE_BUY: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("兑 换")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.NEXT_REWARD: {
                this.btn_operate.node.active = false
                break
            }
            default: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("领 取")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.GREEN
                break
            }
        }

        if (this.data.btnColor != undefined && this.data.btnColor != null) {
            this.btn_operate.color = this.data.btnColor
        }

        return undefined
    }


    onBtnTap() {
        if (this.data.btnFunc) {
            this.data.btnFunc(this.data)
        }

    }
}
