/*
 * @Author: yg
 * @Date: 2023/04/18
 * @Description: 
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListView } from "../../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { Act362ConfigType, Act362DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";

export interface IAct362GiftViewData {
    actCode: number;
    showGiftCode?: number;
    autoClose?: number;
}

@RefClass
export class Act362GiftView extends BasePanel {
    private _tabbar: TabBarComponent;
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _timeTxt: GameLabel;
    private _closeTips: GameLabel;
    private _costItemIcon: GameSprite;

    private _curIndex: number;
    private _param: IAct362GiftViewData;
    private _giftConfig: { giftCode: number, goodId: number, canBuy: boolean, endDt: number, rewards: number[][], text: string, icon: string, cost: number[][] }[];

    private _timer: NodeJS.Timer;

    private _closeTimer: NodeJS.Timer;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/362/Act362GiftView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabbar.onItemSelectCallback = this._onTabBarItemClick.bind(this);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GameLabel);
        this._closeTips = this.ResBase.getComponent("closeTips", GameLabel);
        this._costItemIcon = this.ResBase.getComponent("costItemIcon", GameSprite);
    }

    protected addEvents(): void {
        super.addEvents();
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    public updateView(arg?: IAct362GiftViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateGiftConfig();
        this._updateTabbar();

        let tabBarData = this._tabbar.data;
        if (tabBarData?.length) {
            let index = tabBarData[0].index;
            if (arg.showGiftCode) {
                let showIndex = this._giftConfig.findIndex((config) => config.giftCode == arg.showGiftCode);
                if (tabBarData.findIndex((data) => data.index == showIndex) != -1) {
                    index = showIndex;
                }
            }
            this._tabbar.setIndex(index);
        } else {
            PopMgr.Ins.show('没有礼包内容');
            TimeMgr.Ins.callFew(() => {
                this.close();
            })
        }

        if (arg.autoClose) {
            this._closeTips.node.active = true;

            let leftTime = arg.autoClose;
            this._closeTips.string = `${leftTime}s后自动关闭`;
            this._clearCloseTimer();
            this._closeTimer = setInterval(() => {
                leftTime--;
                if (leftTime > 0) {
                    this._closeTips.string = `${leftTime}s后自动关闭`;
                } else {
                    this._clearCloseTimer();
                    this.close();
                }
            }, 1000);
        } else {
            this._closeTips.node.active = false;
        }
    }

    private _updateGiftConfig(): void {
        this._giftConfig = [];

        let info: Act362ConfigType = ActivityModule.Ins.getInfo(this._param.actCode)?.config;
        let data: Act362DataType = ActivityModule.Ins.getData(this._param.actCode);
        if (!info || !data?.giftMap?.length) return;

        data.giftMap.forEach((giftInfo) => {
            let giftConfig = undefined;
            if (giftInfo[0] >= 10000) {
                giftConfig = info.t_gift.find((gift) => gift.g_id == giftInfo[0]);
            }
            else {
                giftConfig = info.t_gifts.find((gift) => gift.g_id == giftInfo[0]);
            }
            if (giftConfig) {
                this._giftConfig.push({
                    giftCode: giftConfig.g_id,
                    goodId: giftConfig.s_id,
                    canBuy: true,
                    endDt: giftInfo[1],
                    rewards: giftConfig.rewards,
                    text: giftConfig.name || '礼包',
                    icon: giftConfig.icon || '',
                    cost: giftConfig.costs
                })
            }
        })
    }

    private _updateTabbar(): void {
        let listDatas: ITabBarItemData[] = [];
        let giftConfig = this._giftConfig;
        for (let i = 0; i < giftConfig.length; ++i) {
            let config = giftConfig[i];
            listDatas.push({ index: i, text: config.text, icon: "ext_ui/activity/entranceIcon/" + config.icon });
        }
        if (listDatas.length) {
            this._tabbar.setData(listDatas);
        }
    }

    private _udpateGift(): void {
        let config = this._giftConfig[this._curIndex];
        if (!config) return;

        if (config.goodId) {
            this._costItemIcon.node.active = false;
            let goodInfo = RechargeModule.Ins.getGoodInfo(config.goodId);
            if (goodInfo) {
                if (config.canBuy) {
                    this._buyBtn.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
                    this._buyBtn.color = BTN_COLOR.YELLOW;
                } else {
                    this._buyBtn.label.string = i18n`已购买`;
                    this._buyBtn.color = BTN_COLOR.GRAY;
                }
                this._rewardList.dataProvider = GeneralConfig.convertRewardList(config.rewards);
            } else {
                PopMgr.Ins.show(i18n("找不到商品信息"));
            }
        } else {
            if (config.canBuy) {
                this._costItemIcon.node.active = true;
                let cost = config.cost[0];
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
                this._costItemIcon.source = loader.icon;
                this._buyBtn.label.string = cost[2].toString();
                this._buyBtn.color = BTN_COLOR.YELLOW;
            } else {
                this._costItemIcon.node.active = false;
                this._buyBtn.label.string = i18n`已购买`;
                this._buyBtn.color = BTN_COLOR.GRAY;
            }
            this._rewardList.dataProvider = GeneralConfig.convertRewardList(config.rewards);
        }

        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = config.endDt - serverTime;
        this._timeTxt.string = TimerManager.Ins.getFormatBySecond1(leftTime);
        this._clearTimer();
        this._timer = setInterval(() => {
            leftTime--;
            if (leftTime > 0) {
                this._timeTxt.string = TimerManager.Ins.getFormatBySecond1(leftTime);
            } else {
                this._clearTimer();
            }
        }, 1000);
    }

    private _onTabBarItemClick(index: number, data?: ITabBarItemData): void {
        this._curIndex = index;
        this._udpateGift();
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this._param.actCode) return;

        this._updateGiftConfig();
        this._updateTabbar();

        if (this._giftConfig.length <= 0) {
            this.close();
        } else {
            let tabBarData = this._tabbar.data;
            if (tabBarData.findIndex((data) => data.index == this._curIndex) != -1) {
                this._tabbar.setIndex(this._curIndex);
            } else {
                this._tabbar.setIndex(tabBarData[0].index);
            }
        }
    }

    private _onBuyBtnClick(): void {
        let config = this._giftConfig[this._curIndex];
        if (!config) return;

        if (!this._param?.actCode) return;

        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = config.endDt - serverTime;
        if (leftTime <= 0) {
            PopMgr.Ins.show('礼包已过期');
            return;
        }

        let goodId = config.goodId;
        if (goodId) {
            let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
            if (!goodInfo) {
                PopMgr.Ins.show(i18n("找不到商品信息"));
                return;
            }

            let giftCode = config.giftCode;
            if (config.canBuy) {
                let info = ActivityModule.Ins.getInfo(this._param.actCode);
                let ext = {
                    activityType: this._param.actCode,
                    code: giftCode,
                    productName: info?.productName,
                    reward: config.rewards,
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
            } else {
                PopMgr.Ins.show(i18n("已购买"));
            }
        } else {
            if (EntityDataLoader.Ins.checkEnough(config.cost), true) {
                ActivityModule.Ins.doCommonOperation({
                    code: this._param.actCode,
                    jsonArgs: JSON.stringify({
                        gid: config.giftCode
                    })
                }, { gid: config.giftCode })
            }
        }
    }

    private _clearTimer(): void {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = undefined;
        }
    }

    private _clearCloseTimer(): void {
        if (this._closeTimer) {
            clearInterval(this._closeTimer);
            this._closeTimer = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearTimer();
        this._clearCloseTimer();
    }
}