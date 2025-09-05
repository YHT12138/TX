/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 活动期间生涯礼包
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, PerformType } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { BindPhonePanel } from "../../player/BindPhonePanel";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView21Kefu } from "./ActView21Kefu";

@RefClass
export class ActView21 extends ActivityBasePanel {
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _curCfg;
    private _titleTxt: GameLabel;
    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView21";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._titleTxt = this.ResBase.getComponent("titleTxt", GameLabel);

    }

    public addEvents(): void {
        super.addEvents();
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.BindPhoneStatusUpdate, this.clickCallBakc, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.BindPhoneStatusUpdate, this.clickCallBakc, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let targeted = this.data.targeted || [];
        let info = this.info;
        let config = info.config[0];
        this._curCfg = config;
        let reward = config[2];
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(reward);

        if (targeted.indexOf(this._curCfg[0]) >= 0) {
            this._buyBtn.label.string = i18n("已领取")
            this._buyBtn.color = BTN_COLOR.GRAY
        } else {
            if (!PlayerModule.Ins.hasBindPhone) {
                this._buyBtn.label.string = i18n("前往认证")
            } else {
                this._buyBtn.label.string = i18n("领取奖励")
            }
        }

        let gameName = SDKMgr.Ins.getPerformConfig(PerformType.GameName, "") || "王者猎人"
        this._titleTxt.string = `${gameName}特权`

    }


    public commonOperationHandle(source: any, args: any[]) {
        super.commonOperationHandle(source, args);
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let targeted = this.data.targeted || [];
        if (PlayerModule.Ins.hasBindPhone && this._curCfg && targeted.indexOf(this._curCfg[0]) >= 0) {
            //弹窗
            UIMgr.Ins.open(ActView21Kefu, UILayerType.View);
        }
    }


    private clickCallBakc() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.UserNameRecharge], EActivityType_Activity_Enum.UserNameRecharge)
        this.updateView();

    }

    private _onCliclBuyBtn(): void {

        let targeted = this.data.targeted || [];

        if (targeted.indexOf(this._curCfg[0]) >= 0) {
            MsgUtils.Ins.addMidMsg(i18n("已领取"))
        } else {
            if (!PlayerModule.Ins.hasBindPhone) {
                UIMgr.Ins.open(BindPhonePanel, UILayerType.View)
            } else {
                ActivityModule.Ins.getCommonReward({
                    code: this.code,
                    jsonArgs: JSON.stringify({ code: this._curCfg[0], num: 1 })
                });
            }
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }

    private _clear(): void {
    }
}