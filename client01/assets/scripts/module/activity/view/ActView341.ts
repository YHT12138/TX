/*
 * @Author: yg
 * @Date: 2022/10/20
 * @Description: 小额礼包
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, COLOR_2_FONT_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { MathUtils } from "../../../core/utils/MathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActView341Component } from "../component/ActView341Component";
import { Act341ConfigType, Act341DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

const giftItemConfig: { [day: number]: { icon: string, effect: string } } = {
    [1]: {
        icon: 'activity/ui/341/auto/th_img_libaokuanghuang',
        effect: '',
    },
    [2]: {
        icon: 'activity/ui/341/auto/th_img_libaokuanghuang',
        effect: '',
    },
    [3]: {
        icon: 'activity/ui/341/auto/th_img_libaokuangzi',
        effect: 'activity/ui/341/spine/ui_wangshengjie_tehuilibaoshanguan/ui_wangshengjie_tehuilibaoshanguan',
    },
    [4]: {
        icon: 'activity/ui/341/auto/th_img_libaokuanghuang',
        effect: '',
    },
    [5]: {
        icon: 'activity/ui/341/auto/th_img_libaokuanghuang',
        effect: '',
    },
    [6]: {
        icon: 'activity/ui/341/auto/th_img_libaokuanghuang',
        effect: '',
    },
    [7]: {
        icon: 'activity/ui/341/auto/th_img_libaokuangcheng',
        effect: 'activity/ui/341/spine/ui_wangshengjie_tehuilibaoshanguan/ui_wangshengjie_tehuilibaoshanguan',
    },
}

type GiftConfig = Act341ConfigType[0];

@RefClass
export class ActView341 extends ActivityBasePanel {
    private _giftList: ActView341Component[] = [];
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _rewardTips: cc.RichText;
    private _timeTxt: cc.Label;
    private _curGiftTips: cc.Label;
    private _originPrice: cc.Label;
    private _unlockTips: cc.Label;
    private _unopenTips: cc.Label;
    private _priceLine: GameSprite;

    private _isClickGetBtn: boolean = false;

    private _curGiftDay: number = 0;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView341";
    }

    public init(root: cc.Node): void {
        super.init(root);
        let giftListNode = this.ResBase.getNode("giftList");
        giftListNode.children.forEach((node) => {
            let comp = node.getComponent(ActView341Component);
            comp && this._giftList.push(comp);
        })
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("getBtn", CommonButtonComponent);
        this._rewardTips = this.ResBase.getComponent("rewardTips", cc.RichText);
        this._timeTxt = this.ResBase.getComponent("timeTxt", cc.Label);
        this._curGiftTips = this.ResBase.getComponent("curGiftTips", cc.Label);
        this._originPrice = this.ResBase.getComponent("originPrice", cc.Label);
        this._unlockTips = this.ResBase.getComponent("unlockTips", cc.Label);
        this._unopenTips = this.ResBase.getComponent("unopenTips", cc.Label);
        this._priceLine = this.ResBase.getComponent("priceLine", GameSprite);
    }

    public addEvents(): void {
        super.addEvents();
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onClickBuyBtn, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onClickBuyBtn, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._curGiftDay = this._getCurShowGiftDay();
        this._updateRewardTips();
        this._updateGiftList();
        this._updateCurGiftDetail();
        this.decorateTimer(this._timeTxt);
    }

    private _updateRewardTips(): void {
        let tips3 = this._getRewardTipsByDay(3);
        let tips7 = this._getRewardTipsByDay(7);
        this._rewardTips.string = `<outline color=#000000 width = 3>${tips3}，${tips7}</outline>`;
    }

    private _getRewardTipsByDay(day: number): string {
        let cfg = this._getGiftCfgByDay(day);
        let targetItem = cfg[2][0];
        let itemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(targetItem[0], targetItem[1]);
        return i18n`第${MathUtils.formatNumToCharacter(day)}日送<color=${COLOR_2_FONT_COLOR[itemLoader.color]}>${itemLoader.name}</c>`;
    }

    private _updateGiftList(): void {
        let cfgs = (this.info.config as Act341ConfigType);
        cfgs.forEach((cfg, index) => {
            if (this._giftList[index]) {
                let dayNum = index + 1;
                this._giftList[index].data = {
                    day: dayNum,
                    giftIconSource: giftItemConfig[dayNum].icon,
                    giftEffectSource: giftItemConfig[dayNum].effect,
                    status: this._getGiftStateByDay(dayNum),
                    selected: this._curGiftDay == dayNum,
                    onItemClick: this._onItemClick.bind(this)
                }
            }
        })
    }

    private _onItemClick(day: number): void {
        if (this._curGiftDay == day) return;

        let preIndex = this._curGiftDay - 1;
        let preData = this._giftList[preIndex].data;
        preData.selected = false;
        this._giftList[preIndex].data = preData;

        this._curGiftDay = day;
        let curIndex = this._curGiftDay - 1;
        let curData = this._giftList[curIndex].data;
        curData.selected = true;
        this._giftList[curIndex].data = curData;

        this._updateCurGiftDetail();
    }

    private _updateCurGiftDetail(): void {
        let curCfg = this._getGiftCfgByDay(this._curGiftDay);

        this._curGiftTips.string = i18n`第${this._curGiftDay}日特惠`;
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(curCfg[2]);

        this._originPrice.node.active = false;
        this._unlockTips.node.active = false;
        this._unopenTips.node.active = false;
        this._priceLine.node.active = false;
        let state = this._getGiftStateByDay(this._curGiftDay);
        switch (state) {
            case REWARD_STATUS.AVAILABLE:
                this._originPrice.node.active = true;
                this._priceLine.node.active = true;
                this._originPrice.string = i18n`原价：${LanguageUtils.getInstance().getPriceTextByLan(curCfg[5])}`;
                let goodId = curCfg[1];
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"));
                    return;
                }
                this._buyBtn.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
                this._buyBtn.color = BTN_COLOR.YELLOW;
                break;
            case REWARD_STATUS.FADE_AVAILABLE:
                this._unlockTips.node.active = true;
                this._buyBtn.string = i18n('未解锁');
                this._buyBtn.color = BTN_COLOR.GRAY;
                break;
            case REWARD_STATUS.UNAVAILABLE:
                this._unopenTips.node.active = true;
                this._buyBtn.string = i18n('未开启');
                this._buyBtn.color = BTN_COLOR.GRAY;
                break;
            case REWARD_STATUS.RECEIVED:
                this._buyBtn.string = i18n`已购买`;
                this._buyBtn.color = BTN_COLOR.GRAY;
                break;
        }
    }

    private _getGiftCfgByDay(day: number): GiftConfig | undefined {
        let cfgs = (this.info.config as Act341ConfigType);
        return cfgs[day - 1];
    }

    private _getGiftStateByDay(day: number): REWARD_STATUS {
        let data = (this.data as Act341DataType);
        let curCfg = this._getGiftCfgByDay(day);
        let targeted = data.targeted ?? [];
        if (targeted.indexOf(curCfg[0]) != -1) {
            return REWARD_STATUS.RECEIVED;
        }
        let passDay = this._getPassDay();
        if (passDay < curCfg[4]) {
            return REWARD_STATUS.UNAVAILABLE;
        } else {
            let prevCode = curCfg[3];
            if (prevCode == 0 || targeted.indexOf(prevCode) != -1) {
                return REWARD_STATUS.AVAILABLE;
            } else {
                return REWARD_STATUS.FADE_AVAILABLE;
            }
        }
    }

    private _getPassDay(): number {
        let openDayZeroTime = new Date(GameMgr.Ins.changeLocalTime(this.info.startDt) * 1000);
        openDayZeroTime.setHours(0, 0, 0);
        let startTime = Math.floor(openDayZeroTime.getTime() / 1000);
        let curServerTime = TimerManager.Ins.getServerTime(false);
        return Math.floor((curServerTime - startTime) / (60 * 60 * 24)) + 1;
    }

    private _getCurShowGiftDay(): number {
        let cfgs = (this.info.config as Act341ConfigType);
        for (let i = 0; i < cfgs.length; ++i) {
            let dayNum = i + 1;
            let state = this._getGiftStateByDay(dayNum);
            if (state != REWARD_STATUS.RECEIVED) {
                return dayNum;
            }
        }
        return -1;
    }

    private _onClickBuyBtn(): void {
        let state = this._getGiftStateByDay(this._curGiftDay);
        switch (state) {
            case REWARD_STATUS.AVAILABLE:
                this._buyGift();
                break;
            case REWARD_STATUS.FADE_AVAILABLE:
                PopMgr.Ins.show(i18n('购买前一礼包后方可解锁'));
                break;
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n('未到礼包开启天数，请耐心等候'));
                break;
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n('已购买'));
                break;
        }
    }

    private _buyGift(): void {
        let curCfg = this._getGiftCfgByDay(this._curGiftDay);
        let goodId = curCfg[1];
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }

        let giftCode: number = curCfg[0];
        let ext = {
            activityType: this.code,
            code: giftCode,
            productName: this.info.productName,
            reward: curCfg[2],
        }
        this._isClickGetBtn = true;
        RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (this._isClickGetBtn && name === ClassUtils.getClassName(CommonRewardView)) {
            if (this._getCurShowGiftDay() == -1) {
                this.close();
            }
        }
    }

    public onDataUpdate(source: any, args: any[]): void {
        let code = args && args[0]
        if (code == this.code) {
            this._updateGiftList();
            this._updateCurGiftDetail();
        }
    }

    protected onClose(): void {
        super.onClose();
        this._isClickGetBtn = false;
        this._curGiftDay = 0;
    }
}