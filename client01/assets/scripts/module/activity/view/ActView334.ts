/*
 * @Author: yg
 * @Date: 2022/06/16
 * @Description: 通关礼包
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { Act334DataType, Act334ConfigType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

const enum GiftType {
    /**定时刷新礼包 */
    TimeGift = 1,
    /**通关礼包 */
    PassGift = 2,
    /** 无限列车推送礼包 */
    ValleyGuardBattleGift = 4,
    /** 怯之鬼推送礼包 */
    AbyssLabyrinthGift = 5
}

const PUSH_GIFT_CONFIG: { [type: GiftType | number]: { name: string; suffix: string } } = {
    [GiftType.TimeGift]: {
        name: "",
        suffix: ""
    },
    [GiftType.PassGift]: {
        name: "主线",
        suffix: "关"
    },
    [GiftType.ValleyGuardBattleGift]: {
        name: "无限列车",
        suffix: "波"
    },
    [GiftType.AbyssLabyrinthGift]: {
        name: "怯之鬼",
        suffix: "层"
    }
}

type Act334TabbarData = { icon: string, iconSelect: string, index: number, notAllowTap: boolean, giftCode: number, giftType: number, endDt: number };
type Act334GiftConfig = Act334ConfigType[0][2][0];

@RefClass
export class ActView334 extends ActivityBasePanel {
    private _tabbar: TabBarComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _topTipsBg: GameSprite;
    private _topTipsTxt: cc.Label;
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;
    private _leftBtn: CommonButtonComponent;
    private _rightBtn: CommonButtonComponent;
    private _timeTxt: cc.Label;

    private _timer: NodeJS.Timer;

    private _curIndex: number;
    private _curGiftType: GiftType;
    private _curConfig: Act334GiftConfig;

    private _lastGiftCount = -1

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView334";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabbar.onItemSelectCallback = this._onTabbarTap.bind(this);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._topTipsBg = this.ResBase.getComponent("topTipsBg", GameSprite);
        this._topTipsTxt = this.ResBase.getComponent("topTipsTxt", cc.Label);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._leftBtn = this.ResBase.getComponent("leftBtn", CommonButtonComponent);
        this._rightBtn = this.ResBase.getComponent("rightBtn", CommonButtonComponent);
        this._timeTxt = this.ResBase.getComponent("timeTxt", cc.Label);

        this._heroDynamicModel.code = 41000201;
    }

    public addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        this._leftBtn.addListener(BtnEventType.OnTouchTap, this._onCliclLeftBtn, this);
        this._rightBtn.addListener(BtnEventType.OnTouchTap, this._onCliclRightBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        this._leftBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclLeftBtn, this);
        this._rightBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclRightBtn, this);
        if (this._timer) clearInterval(this._timer);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public updateView(arg?: { giftCode?: number }): void {
        super.updateView(arg);
        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code);
            return;
        }

        if (this._lastGiftCount >= 0) {
            let newCount = this._caculateCount()
            if (newCount == this._lastGiftCount)
                return
            this._lastGiftCount = newCount
        } else {
            this._lastGiftCount = this._caculateCount()
        }
        this._updateTabBar();
        let datas = this._tabbar.data as Act334TabbarData[];
        if (!datas || datas.length <= 0) {
            let a = TimeMgr.Ins.callFew(() => {
                this.close();
                TimeMgr.Ins.remove(a);
            })
            return;
        }
        this._tabbar.setIndex(this._findeIndex(arg?.giftCode));
    }

    private _findeIndex(code: number): number {
        if (code) {
            let datas = this._tabbar.data as Act334TabbarData[];
            if (datas) {
                for (let data of datas) {
                    if (data.giftCode == code) return data.index;
                }
            }

        }
        return 0;
    }

    private _caculateCount() {
        let data = this.data as Act334DataType;
        let serverTime = TimerManager.Ins.getServerTime();
        let targeted = data.targeted || [];
        let giftsInfo = data.timeLimit || {};
        let count = 0
        for (const giftCode in giftsInfo) {
            let code = +giftCode;
            if (targeted.indexOf(code) !== -1) continue;
            let giftInfo = giftsInfo[giftCode];
            if (giftInfo.endDt < serverTime) continue;
            count++
        }

        return count
    }


    private _updateTabBar(): void {
        let data = this.data as Act334DataType;
        let serverTime = TimerManager.Ins.getServerTime();
        let targeted = data.targeted || [];
        let giftsInfo = data.timeLimit || {};
        let dataList: Act334TabbarData[] = [];
        for (const giftCode in giftsInfo) {
            let code = +giftCode;
            if (targeted.indexOf(code) !== -1) continue;
            let giftInfo = giftsInfo[giftCode];
            if (giftInfo.endDt < serverTime) continue;
            dataList.push({
                icon: 'activity/ui/334/auto/xsth_img_xingxing2',
                iconSelect: 'activity/ui/334/auto/xsth_img_xingxing1',
                index: 0,
                notAllowTap: true,
                giftCode: code,
                giftType: giftInfo.giftType,
                endDt: giftInfo.endDt,
            });
        }
        if (dataList.length <= 0) {
            this._tabbar.setData(dataList);
            this._tabbar.node.active = false;
            return;
        }
        dataList.sort((a, b) => {
            if (a.giftType != b.giftType) return b.giftType - a.giftType;
            if (a.endDt != b.endDt) return a.endDt - b.endDt;
            let configA = this._findConfig(a.giftCode, a.giftType);
            let configB = this._findConfig(b.giftCode, b.giftType);
            if (configA && configB) {
                let priceA = RechargeModule.Ins.getGoodInfo(configA[1])?.price ?? 0;
                let priceB = RechargeModule.Ins.getGoodInfo(configB[1])?.price ?? 0;
                return priceA - priceB;
            }
            return 0;
        })
        for (let i = 0; i < dataList.length; ++i) {
            dataList[i].index = i;
        }
        this._tabbar.setData(dataList);
        this._tabbar.node.active = dataList.length > 1;
        this._updateSwitchBtnVisible();
    }

    private _updateSwitchBtnVisible(): void {
        let dataList = this._tabbar.data;
        this._leftBtn.node.active = dataList.length > 1;
        this._rightBtn.node.active = dataList.length > 1;
    }

    private _updateCurGift(): void {
        let itemData = this._tabbar.data[this._curIndex] as Act334TabbarData;
        if (!itemData) return;
        let { giftType, giftCode } = itemData;
        this._curConfig = this._findConfig(giftCode, giftType);
        if (!this._curConfig) {
            this.logWarning(this.code, '活动找不到对应礼包信息：', giftCode);
            return;
        }
        this._curGiftType = giftType;
        this._updateTopTips();
        this._updateRewards();
        this._updateTimer();
    }

    private _updateTopTips(): void {
        let show = [GiftType.PassGift, GiftType.ValleyGuardBattleGift, GiftType.AbyssLabyrinthGift].includes(this._curGiftType);
        this._topTipsBg.node.active = show;
        if (show) {
            this._topTipsTxt.string = i18n`恭喜${i18n(PUSH_GIFT_CONFIG[this._curGiftType].name)}通过${this._curConfig[2]}${i18n(PUSH_GIFT_CONFIG[this._curGiftType].suffix)}，获得超值礼包，助您一臂之力`;
        }
    }

    private _updateRewards(): void {
        let goodInfo = RechargeModule.Ins.getGoodInfo(this._curConfig[1]);
        if (goodInfo) {
            this._buyBtn.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
            this._rewardList.dataProvider = GeneralConfig.convertRewardList(this._curConfig[3]);
        } else {
            PopMgr.Ins.show(i18n("找不到商品信息"));
        }
    }

    private _updateTimer(): void {
        let data = this.data as Act334DataType;
        let serverTime = TimerManager.Ins.getServerTime();
        let giftInfo = data.timeLimit[this._curConfig[0]];
        if (!giftInfo) return;

        let leftTime = giftInfo.endDt - serverTime;
        this._timeTxt.string = TimerManager.Ins.getFormatBySecond1(leftTime);
        if (this._timer) clearInterval(this._timer);
        this._timer = setInterval(() => {
            leftTime--;
            if (leftTime > 0) {
                this._timeTxt.string = TimerManager.Ins.getFormatBySecond1(leftTime);
            } else {
                clearInterval(this._timer);
                this.close();
            }
        }, 1000);
    }

    private _findConfig(giftCode: number, giftType: number): Act334GiftConfig | undefined {
        let info: Act334ConfigType = this.info.config;
        for (const giftTypeInfo of info) {
            if (giftTypeInfo[0] == giftType) {
                for (const giftInfo of giftTypeInfo[2]) {
                    if (giftInfo[0] == giftCode) {
                        return giftInfo;
                    }
                }
                break;
            }
        }
        return undefined;
    }

    private _onTabbarTap(index: number, data: Act334TabbarData): void {
        this._curIndex = index;
        this._updateCurGift();
    }

    private _onCliclLeftBtn(): void {
        let maxLen = this._tabbar.data.length;
        this._tabbar.setIndex((this._curIndex + maxLen - 1) % maxLen);
    }

    private _onCliclRightBtn(): void {
        let maxLen = this._tabbar.data.length;
        this._tabbar.setIndex((this._curIndex + 1) % maxLen);
    }

    private _onCliclBuyBtn(): void {
        let goodId = this._curConfig[1];
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }

        let targeted = (this.data as Act334DataType).targeted || [];
        let giftCode: number = this._curConfig[0];
        if (targeted.indexOf(giftCode) === -1) {
            let ext = {
                activityType: this.code,
                code: giftCode,
                productName: this.info.productName,
                reward: this._curConfig[3],
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
        } else {
            PopMgr.Ins.show(i18n("已购买"));
        }
    }

    protected onClose(): void {
        super.onClose();
        if (this._timer) clearInterval(this._timer);
    }
}