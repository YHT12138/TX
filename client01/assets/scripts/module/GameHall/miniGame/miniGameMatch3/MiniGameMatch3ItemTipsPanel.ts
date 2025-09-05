
//好了
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, ON_SHOW_DATA_TYPE, PerformType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../../../core/utils/SDKMgrEvents";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { ActEntranceView } from "../../../activity/ActEntranceView";
import { ActivityModule } from "../../../activity/ActivityModule";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { ITEM_TYPE } from "./MiniGameMatch3ViewComponent";

@RefClass
export class MiniGameMatch3ItemTipsPanel extends BasePanel {


    private label_title: cc.Label;
    private label_tips: cc.Label;
    private item_icon: GameSprite;
    private button_ad_get: CommonButtonComponent;
    private button_share_get: GameButton;
    private button_cancel: GameButton;
    private lb_ads: GameLabel;

    constructor() {
        super();
        this.skinName = 'MiniGameMatch3/prefabs/miniGameMatch3ItemTipsPanel'
    }

    public init(root: cc.Node) {
        super.init(root);

        this.label_title = this.ResBase.getComponent("label_title", cc.Label);
        this.label_tips = this.ResBase.getComponent("label_tips", cc.Label);
        this.item_icon = this.ResBase.getComponent("icon", GameSprite);

        this.button_ad_get = this.ResBase.getComponent("btn_get_ad", CommonButtonComponent);
        this.button_share_get = this.ResBase.getComponent("btn_get_share", GameButton);
        this.button_cancel = this.ResBase.getComponent("btn_cancel", GameButton);
        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);

    }

    private itemType: ITEM_TYPE;

    private itemConfig = {
        0: {
            "type": 0,
            "name": "移出道具",
            "icon": 'MiniGameMatch3/ui/auto/cg_img_fanhui2',
            "tips": "移出三个砖块并把他们堆放在下方"
        },
        1: {
            "type": 1,
            "name": "洗牌道具",
            "icon": 'MiniGameMatch3/ui/auto/cg_img_xiluan2',
            "tips": "随机打乱所有未点击的砖块"
        },
        2: {
            "type": 2,
            "name": "撤回道具",
            "icon": 'MiniGameMatch3/ui/auto/cg_img_shuaxin2',
            "tips": "撤回上一次点击的砖块并还原位置"
        }
    }

    public initRunData(itemType: ITEM_TYPE) {
        this.itemType = itemType;
        this.label_title.string = this.itemConfig[itemType].name;
        this.label_tips.string = this.itemConfig[itemType].tips;
        this.item_icon.source = this.itemConfig[itemType].icon;
        if (GameHallModule.Ins.getTodayShareTime(EMiniGameType_Common_Enum.Alpaca) >= GameHallModule.Ins.getMaxShareTime(EMiniGameType_Common_Enum.Alpaca)) {
            this.button_share_get.node.active = false;
            this.button_ad_get.node.active = true;
        } else {
            this.button_share_get.node.active = true;
            this.button_ad_get.node.active = false;
        }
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

    public updateView(args: any): void {
        this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);
    }


    private onAdsClick(): void {
        // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
    }


    onAdClick() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.IsGameHallAdvPass, false)) {
            this.onGetItem();
        }
        else {
            if (ActivityModule.Ins.haveMonthCard) {
                this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.match3UseItem }]);
                return;
            }
            SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.match3UseItem });
        }
    }


    onShareClick() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.IsGameHallAdvPass, false)) {
            this.onGetItem();
        }
        else {
            if (ActivityModule.Ins.haveMonthCard) {
                this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.match3UseItem }]);
                return;
            }
            SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.match3UseItem });
        }
    }


    private _advPlayFinish(target: any, args: any[]): void {
        let params = args[0];
        let key = params["ad_position"];
        if (key == ADV_FUNTION_NAME.match3UseItem) {
            this.onGetItem();
        }
    }

    onGetItem() {
        GameHallModule.Ins.addTodayShareTime(EMiniGameType_Common_Enum.Alpaca);
        GameHallModule.Ins.miniGameMatch3GameData.requestItemByType(this.itemType);
        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnMatch3GetItem);
        this.close();
    }

    public onClick() {

    }

    public onClose() {
        super.onClose();
    }
}
