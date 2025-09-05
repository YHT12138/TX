import { IListItem } from "../../../../component/ui/list/ListView";
import { REWARD_STATUS, BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityDataItem } from "../../base/ActivityDataItem";

const { ccclass, property } = cc._decorator;

export interface ActView38006ItemData extends ActivityDataItem {
    heroCode: number,
    iconSource: string

    buyFun111(info: ActView38006ItemData): Function
    show111(info: ActView38006ItemData): Function

}




@ccclass
export class ActView38006Item extends cc.Component implements IListItem {

    @property(GameSprite)
    bg: GameSprite = null;
    @property(CommonButtonComponent)
    btn: CommonButtonComponent = null;

    @property(GameButton)
    btnDetail: GameButton = null;


    private _data: ActView38006ItemData = undefined;

    index: number;

    get data() {
        return this._data;
    }
    set data(value: ActView38006ItemData) {
        this._data = value;

        let info = this._data;
        this.bg.source = `activity/ui/38006/${info.iconSource}`

        let status = info.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                this.btn.string = info.btnLabel
                this.btn.color = BTN_COLOR.YELLOW

                break
            case REWARD_STATUS.HASBUY:
                this.btn.string = '已购买'
                this.btn.color = BTN_COLOR.GRAY
                break
            case REWARD_STATUS.AVAILABLE:


                break
        }

    }

    protected onEnable(): void {
        this.btn.addListener(BtnEventType.OnTouchEnd, this._buy1, this)

        this.btnDetail.addListener(BtnEventType.OnTouchEnd, this._show2, this)
    }

    protected onDisable(): void {
        this.btn.removeListener(BtnEventType.OnTouchEnd, this._buy1, this)

        this.btnDetail.removeListener(BtnEventType.OnTouchEnd, this._show2, this)
    }


    private _buy1() {
        if (this._data.buyFun111) {
            this._data.buyFun111(this._data)
        }
    }

    private _show2() {
        if (this._data.show111) {
            this._data.show111(this._data)
        }
    }

}
