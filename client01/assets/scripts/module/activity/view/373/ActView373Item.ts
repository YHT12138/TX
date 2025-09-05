import { IListItem } from "../../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityDataItem } from "../../base/ActivityDataItem";


const { ccclass, property } = cc._decorator;



@ccclass
export class ActView373Item extends cc.Component implements IListItem {

    @property(cc.Label)
    progressLb: cc.Label = null;

    @property(cc.Label)
    gradeLb: cc.Label = null;

    @property(cc.Label)
    tittle: cc.Label = null;

    @property(commonProgressBar)
    progress_bar: commonProgressBar = null;

    @property(CommonButtonComponent)
    btn_operate: CommonButtonComponent = null

    public index: number;

    private _data: ActivityDataItem

    get data() {
        return this._data
    }

    set data(value: ActivityDataItem) {
        this._data = value
        let left = this._data.key;
        let right = this._data.max;
        this.progressLb.string = `${left}/${right}`
        this.progress_bar.init(left, right);
        this.gradeLb.string = `   活跃积分\n+${this._data.rewards}`;
        this.tittle.string = this._data.title


        if (this._data.status == REWARD_STATUS.UNAVAILABLE) {
            this.btn_operate.label.string = i18n("未达成");
            this.btn_operate.color = BTN_COLOR.SMALL_GREY;
        } else if (this._data.status == REWARD_STATUS.AVAILABLE) {
            this.btn_operate.label.string = i18n("领取");
            this.btn_operate.color = BTN_COLOR.SMALL_GREEN;
        }
        else if (this._data.status == REWARD_STATUS.RECEIVED) {
            this.btn_operate.label.string = i18n("已领取");
            this.btn_operate.color = BTN_COLOR.SMALL_GREY;
        }
    }



    protected onEnable(): void {
        this.btn_operate.addListener(BtnEventType.OnTouchEnd, this._click, this)
    }

    protected onDisable(): void {
        this.btn_operate.removeListener(BtnEventType.OnTouchEnd, this._click, this)

    }


    private _click() {
        if (this._data.btnFunc) {
            this._data.btnFunc(this._data)
        }
    }


}
