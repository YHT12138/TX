import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ActivityDataComponent } from "../../activity/base/ActivityDataComponent";
import { ActivityDataItem } from "../../activity/base/ActivityDataItem";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-10-11 16:23:34
 * @LastEditors: yf
 * @LastEditTime: 2022-10-11 16:45:00
 */
const { ccclass, property } = cc._decorator
@ccclass
export class CommunityWelfareGameTaskItem extends ListItemRenderComponent<ActivityDataItem> {
    @property(cc.Label)
    public lb_title: cc.Label = undefined;
    @property(CommonButtonComponent)
    public btn_ope: CommonButtonComponent = undefined;
    @property(ListView)
    public list_reawrds: ListView = undefined;
    @property(cc.ProgressBar)
    public pb: cc.ProgressBar = undefined;
    @property(cc.Label)
    public lb_progress: cc.Label = undefined;


    onLoad() {
        super.onLoad && super.onLoad()
        this.list_reawrds.setItemComponent(BaseItem)
    }

    public dataChanged() {
        super.dataChanged()
        this.lb_title.string = this.data.title
        let rewards = []
        this.data.rewards.forEach(e => {
            rewards.push({
                type: e[0],
                code: e[1],
                num: e[2],
            })
        })
        this.list_reawrds.dataProvider = rewards


        switch (this.data.status) {
            case REWARD_STATUS.UNAVAILABLE:
                this.btn_ope.color = BTN_COLOR.SMALL_GREY
                this.btn_ope.label.string = i18n`未完成`
                break
            case REWARD_STATUS.AVAILABLE:
                this.btn_ope.color = BTN_COLOR.SMALL_GREEN
                this.btn_ope.label.string = i18n`领 取`
                break
            case REWARD_STATUS.RECEIVED:
                this.btn_ope.color = BTN_COLOR.SMALL_GREY
                this.btn_ope.label.string = i18n`已领取`
                break
        }

        let key = this.data.key
        let max = this.data.max || 1
        this.lb_progress.string = `${key}/${max}`
        this.pb.progress = key / max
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