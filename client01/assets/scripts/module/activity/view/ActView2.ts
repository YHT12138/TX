/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 活动期间生涯礼包
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import UIAnimationScale from "../../../extension/view/animations/UIAnimationScale";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { Act2DataType, Act2ConfigType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView2 extends ActivityBasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;

    private _curConfig: Act2ConfigType[0];

    private _isClickBuyBtn: boolean;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView2";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._heroDynamicModel.code = 41000101;
    }

    public addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        // 点击购买按钮后不刷新信息，等重新打开再刷新
        if (this._isClickBuyBtn) return;

        let targeted = (this.data as Act2DataType).targeted || [];
        let allConfigs: Act2ConfigType = this.info.config;
        for (let config of allConfigs) {
            let giftCode = config[0];
            if (targeted.findIndex((targetedInfo) => targetedInfo.code == giftCode) === -1) {
                this._curConfig = config;
                break;
            }
        }
        if (!this._curConfig) {
            PopMgr.Ins.show(i18n("找不到配置"));
            return;
        }

        let goodInfo = RechargeModule.Ins.getGoodInfo(this._curConfig[1]);
        if (goodInfo) {
            this._buyBtn.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
            this._rewardList.dataProvider = GeneralConfig.convertRewardList(this._curConfig[2]);
        } else {
            PopMgr.Ins.show(i18n("找不到商品信息"));
        }
    }

    private _onCliclBuyBtn(): void {
        let goodId = this._curConfig[1];
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }

        let targeted = (this.data as Act2DataType).targeted || [];
        let giftCode = this._curConfig[0];
        if (targeted.findIndex((targetedInfo) => targetedInfo.code == giftCode) === -1) {
            this._isClickBuyBtn = true;
            let ext = {
                activityType: this.code,
                code: giftCode,
                productName: this.info.productName,
                reward: this._curConfig[2],
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
        } else {
            PopMgr.Ins.show(i18n("已兑换"));
        }
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 监听奖励页面打开代替充值成功回调
        let name: string = args[0];
        if (this._isClickBuyBtn && name === ClassUtils.getClassName(CommonRewardView)) {
            if (this._checkCanClose()) {
                this.close();
            } else {
                this._doFakeCloseAnim();
            }
        }
    }

    private _checkCanClose(): boolean {
        let data: Act2DataType = this.data;
        let allConfigs: Act2ConfigType = this.info.config;
        let targeted = data.targeted || [];
        return targeted.length >= allConfigs.length;
    }

    private _doFakeCloseAnim(): void {
        this.isClickMaskerToClose = false;
        this.root.getComponent(UIAnimationScale).doClose(() => {
            UIUtils.setNodeRenderAble(this.root, false);
        });
    }

    private _doFakeOpenAnim(): void {
        this.isClickMaskerToClose = true;
        UIUtils.setNodeRenderAble(this.root, true);
        this.root.getComponent(UIAnimationScale).doOpen(undefined);
    }

    private _onRewardViewClose(): void {
        if (this._isClickBuyBtn) {
            this._clear();
            this._doFakeOpenAnim();
            this.updateView();
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }

    private _clear(): void {
        this._isClickBuyBtn = false;
        this._curConfig = undefined;
    }
}