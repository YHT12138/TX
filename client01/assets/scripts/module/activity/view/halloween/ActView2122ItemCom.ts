import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../../component/ui/list/ListItemRenderComponent";
import { BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityDataItem } from "../../base/ActivityDataItem";

const { ccclass, property } = cc._decorator
@ccclass
export class ActView2122ItemCom extends ListItemRenderComponent<ActivityDataItem> {
    @property(CommonButtonComponent)
    public btn_ope: CommonButtonComponent = undefined;
    @property(cc.Label)
    public lb_left: cc.Label = undefined;
    @property(BaseItem)
    public base_item_cost: BaseItem = undefined;
    @property(cc.Label)
    public lb_cur: cc.Label = undefined;
    @property(cc.Label)
    public lb_cost: cc.Label = undefined;
    @property(BaseItem)
    public base_item_reward: BaseItem = undefined;


    onUpdateComponentDone() {
        let cost = this.data.ext[0]
        let info = EntityDataLoader.Ins.getDataLoader({
            type: cost[0],
            code: cost[1],
            num: cost[2],
        })
        this.base_item_cost.isShowNumLabel = false
        let haveNum = info.hasNum
        let needNum = cost[2]
        if (haveNum >= needNum) {
            this.lb_cur.node.color = ColorUtils.hexToCCColor(0x7bf1f8)
        } else {
            this.lb_cur.node.color = ColorUtils.hexToCCColor(0xff666c)
        }
        this.lb_cur.string = haveNum + ""
        this.lb_cost.string = "/" + needNum

        this.base_item_cost.data = {
            type: cost[0],
            code: cost[1],
            num: 0,
        }


        let reward = this.data.rewards[0]
        this.base_item_reward.data = {
            type: reward[0],
            code: reward[1],
            num: reward[2],
        }

        // this.lb_left.string = i18n`可兑换${this.data.max - this.data.key}次`
        this.lb_left.string = i18n`${this.data.key}/${this.data.max}`;

        if (this.data.max - this.data.key > 0) {
            this.btn_ope.label.string = i18n`兑换`
            this.btn_ope.color = BTN_COLOR.YELLOW
        } else {
            this.btn_ope.label.string = i18n`已兑换`
            this.btn_ope.color = BTN_COLOR.GRAY
        }
    }



    onEnable() {
        this.btn_ope.addListener(BtnEventType.OnTouchTap, this._onBtnOpeTap, this)
    }
    onDisable() {
        this.btn_ope.removeListener(BtnEventType.OnTouchTap, this._onBtnOpeTap, this)

    }

    private _onBtnOpeTap() {
        this.data.btnFunc(this.data)
    }
}