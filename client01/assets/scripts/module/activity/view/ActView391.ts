import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

type Act391ConfigType = {
    giftCode: number;       // [0] 礼包ID
    shopCode: number;       // [1] 商品ID
    rewards: any[];         // [2] 具体奖励列表
    startDaysTime: number;  // [3] 礼包开启时间（开服时间）
}

type Act391LocalDataType = {
    giftCode: number;
    startTime: number;
}

// 礼包有效时间
const validTime = 7200;// (s) == (/3600) 小时

// 判断礼包是否过期
export function isExpired(giftCode: number): boolean {
    let localData = UserCacheMgr.Ins.getData("ActView391") as Act391LocalDataType;
    if (localData && localData.giftCode == giftCode) {
        let curTime = TimerManager.Ins.getServerTime();
        let timeGap = curTime - localData.startTime;
        return timeGap > validTime;
    }
    return false;
}

// 判断是否已购买的函数
export function isBuyed(code: number): boolean {
    let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.PopTimeLimitGift);
    if (!data || !data.giftL) {
        return false;
    }
    for (let i = 0; i < data.giftL.length; i++) {
        if (data.giftL[i].code == code) {
            return true;
        }
    }
    return false;
}

/**
 * 限购礼包
 * 期限礼包, code = 391
    [[礼包code, 商品id(0为免费), 奖励, 购买次数限制, 重置类型(enum.ECycleType)]]
 */
@RefClass
export class ActView391 extends ActivityBasePanel {
    private _topTipsBg: GameSprite;
    private _topTipsTxt: cc.Label;
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;
    private _leftBtn: CommonButtonComponent;
    private _rightBtn: CommonButtonComponent;
    private _lb_timer: GameLabel;
    private _priceLabel: GameLabel;

    private _curIndex: number = 0;
    private _useful_configs: Act391ConfigType[] = [];

    private _localData: Act391LocalDataType = null;

    public constructor () {
        super();
        this.skinName = "activity/prefabs/views/ActView391";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._topTipsBg = this.ResBase.getComponent("topTipsBg", GameSprite);
        this._topTipsBg.node.active = false;
        this._topTipsTxt = this.ResBase.getComponent("topTipsTxt", cc.Label);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._leftBtn = this.ResBase.getComponent("leftBtn", CommonButtonComponent);
        this._rightBtn = this.ResBase.getComponent("rightBtn", CommonButtonComponent);
        this._lb_timer = this.ResBase.getComponent("lb_timer", GameLabel);
        this._priceLabel = this.ResBase.getComponent("priceLabel", GameLabel);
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
        this._updateUsefulConfigs();
        if (this._useful_configs.length <= 0) {
            // 无可购买礼包时，退出
            this.close();
            return;
        }
        this._updateLocalData();

        let goodInfo = RechargeModule.Ins.getGoodInfo(this._getCurConfig().shopCode);
        this._priceLabel.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
        // this.decorateTimer(this._lb_timer);
        this._updateTimer();
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(this._getCurConfig().rewards);
    }

    /*
    / 暂只支持只有单个礼包
    */
    private _updateLocalData() {
        let localData = UserCacheMgr.Ins.getData("ActView391") as Act391LocalDataType;
        if (!localData || localData.giftCode != this._getCurConfig().giftCode) {
            localData = {
                giftCode: this._getCurConfig().giftCode,
                startTime: TimerManager.Ins.getServerTime()
            }
            UserCacheMgr.Ins.saveData("ActView391", localData);
            return;
        }
    }

    // 筛选可购买的礼包数据
    private _updateUsefulConfigs() {
        this._useful_configs = [];
        let config: Act391ConfigType = null;
        this.info.config.forEach(element => {
            config = {
                giftCode: element[0],
                shopCode: element[1],
                rewards: element[2],
                startDaysTime: element[3],
            }
            if (!config.giftCode || !config.shopCode ||
                !config.rewards || !config.startDaysTime) {
                console.error("活动配置错误，数据不能为空");
                return;
            }
            if (config.startDaysTime == TimerManager.Ins.getServerOpenDays() && !isBuyed(config.giftCode) && !isExpired(config.giftCode)) {
                this._useful_configs.push(config);
            }
        });
    }

    private _updateTimer() {
        let localData = UserCacheMgr.Ins.getData("ActView391") as Act391LocalDataType;
        let curTime = TimerManager.Ins.getServerTime();
        let timeGap = curTime - localData.startTime;
        this._lb_timer.string = TimerManager.Ins.getFormatBySecond2(validTime - timeGap)
    }

    private _getCurConfig(): Act391ConfigType {
        if (this._useful_configs.length <= 0) {
            return null;
        }
        return this._useful_configs[this._curIndex];
    }

    private _onCliclBuyBtn(): void {
        let goodId = this._getCurConfig().shopCode;
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }

        let giftCode: number = this._getCurConfig().giftCode;
        if (!isBuyed(giftCode)) {
            let ext = {
                activityType: this.code,
                code: giftCode,
                reward: this._getCurConfig().rewards,
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
        } else {
            PopMgr.Ins.show(i18n("已购买"));
        }
    }

    private _onCliclLeftBtn(): void {
        if (this._curIndex <= 0) {
            return;
        }
        this._curIndex--;
        this.updateView();
    }

    private _onCliclRightBtn(): void {
        if (this._curIndex >= this._useful_configs.length - 1) {
            return;
        }
        this._curIndex++;
        this.updateView();
    }
}