//1
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, PerformType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../../../core/utils/SDKMgrEvents";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { ActEntranceView } from "../../../activity/ActEntranceView";
import { ActivityModule } from "../../../activity/ActivityModule";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";


@RefClass
export class MiniGameSaveGoatGetTipsView extends BasePanel {

    private label_tips: cc.Label;
    private button_ad_get: GameButton;
    private button_share_get: GameButton;
    private button_cancel: GameButton;
    private lb_ads: GameLabel;

    constructor() {
        super();
        this.skinName = "miniGameSaveGoat/prefabs/getTipsView"
    }

    public init(root: cc.Node) {
        super.init(root);

        this.label_tips = this.ResBase.getComponent("label_tips", cc.Label);

        this.button_ad_get = this.ResBase.getComponent("btn_get_ad", GameButton);
        this.button_share_get = this.ResBase.getComponent("btn_get_share", GameButton);
        this.button_cancel = this.ResBase.getComponent("btn_cancel", GameButton);

        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
    }

    public initRunData() {
        // if (GameHallModule.Ins.getTodayShareTime(EMiniGameType_Common_Enum.ProtectSheep) >= GameHallModule.Ins.getMaxShareTime(EMiniGameType_Common_Enum.ProtectSheep)) {
        //     this.button_share_get.node.active = false;
        //     this.button_ad_get.node.active = true;
        // } else {
        //     this.button_share_get.node.active = true;
        //     this.button_ad_get.node.active = false;
        // }
    }

    public updateView(args: any): void {
        this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);
    }

    private onAdsClick(): void {
        // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
    }

    public addEvents() {
        this.button_cancel.addListener(BtnEventType.OnTouchTap, this.close, this);
        this.button_share_get.addListener(BtnEventType.OnTouchTap, this.onShareClick, this);
        this.button_ad_get.addListener(BtnEventType.OnTouchEnd, this.onAdClick, this);
        this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

        SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);
    }

    public removeEvents() {
        this.button_cancel.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this.button_share_get.removeListener(BtnEventType.OnTouchTap, this.onShareClick, this);
        this.button_ad_get.removeListener(BtnEventType.OnTouchEnd, this.onAdClick, this);
        this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

        SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);

    }
    onAdClick() {

        if (SDKMgr.Ins.getPerformConfig(PerformType.IsGameHallAdvPass, false)) {
            this.onGetItem();
        }
        else {
            if (ActivityModule.Ins.haveMonthCard) {
                this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.SaveGoatGetTips }]);
                return;
            }
            SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.SaveGoatGetTips });
        }


    }

    onShareClick() {
        this.onGetItem();
        return
        // SDKMgr.Ins.sdk.share({
        //     recommendScene: SHARE_SCENE.XyxRise,
        // }, () => {
        //     this.onGetItem();
        // })
    }

    onGetItem() {
        GameHallModule.Ins.addTodayShareTime(EMiniGameType_Common_Enum.ProtectSheep);
        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatShowTips);
        this.close();
    }

    public onClick() {

    }

    private _advPlayFinish(target: any, args: any[]): void {
        let params = args[0];
        let key = params["ad_position"];
        if (key == ADV_FUNTION_NAME.SaveGoatGetTips) {
            this.onGetItem();
        }
    }

    public onClose() {
        super.onClose();
    }
}
