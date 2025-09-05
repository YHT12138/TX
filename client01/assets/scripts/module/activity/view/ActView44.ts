import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView44 extends ActivityBasePanel {
    private _lb_times: GameLabel;
    private _list_reward: ScrollerListComponent<IEntityData>;
    private _lb_time: GameLabel;
    private _btn_buy: CommonButtonComponent;
    private _tabbar: TabBarComponent;
    private _btn_close: CommonButtonComponent;
    private _btn_left: CommonButtonComponent;
    private _btn_right: CommonButtonComponent;
    private _bg_1: GameSprite;
    private _tittle_1: GameLabel;

    private _curConfig: any
    private _giftCode = 0
    private _curIndex = 0

    private _isOpen = true;
    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/midAutumn/ActView44";
        // this.useDefaultAnimation = false;
    }



    public init(root: cc.Node) {
        super.init(root)
        this._lb_times = this.ResBase.getComponent("lb_times", GameLabel);
        this._list_reward = this.ResBase.getComponent("list_reward", ScrollerListComponent);
        this._list_reward.setItemComponent(BaseItem)
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent);
        this._btn_right = this.ResBase.getComponent("btn_right", CommonButtonComponent);
        this._bg_1 = this.ResBase.getComponent("bg_1", GameSprite);
        this._tittle_1 = this.ResBase.getComponent("tittle_1", GameLabel);

    }



    public initRunData() {
        this._isOpen = true;
    }

    private _updateTabBar(): void {
        let data = this.data;

        let serverTime = TimerManager.Ins.getServerTime();
        // let targeted: number[] = []
        // if (data.tasks && (typeof data.tasks != 'object')) {
        //     targeted = data.tasks
        // }

        let giftsInfo: { code: number, dua: number, st: number, times: number }[] = data.giftL || [];
        let dataList = []
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            let code = item.code
            let endDt = item.dua + item.st;
            if (item.times) continue;
            if (endDt < serverTime) continue;

            dataList.push({
                icon: 'activity/ui/334/auto/xsth_img_xingxing2',
                iconSelect: 'activity/ui/334/auto/xsth_img_xingxing1',
                index: 0,
                notAllowTap: true,
                giftCode: code,
                endDt: endDt,
            });
        }
        if (dataList.length <= 0) {
            this._isOpen = false;
            return
        }
        dataList.sort((a, b) => {
            if (a.endDt != b.endDt) return a.endDt - b.endDt;
            if (a.giftType != b.giftType) return b.giftCode - a.giftCode;
            return 0;
        })
        for (let i = 0; i < dataList.length; ++i) {
            dataList[i].index = i;
        }
        this._tabbar.setData(dataList);
        this._tabbar.node.active = dataList.length > 1;

    }

    private _updateBtn() {
        this._btn_left.node.active = this._tabbar.data.length > 1 && this._curIndex > 0
        this._btn_right.node.active = this._tabbar.data.length > 1 && this._curIndex < this._tabbar.data.length - 1
    }

    public updateView(params?) {
        super.updateView(params);
        //@ts-ignore
        if (this.code == 1044) {
            this._bg_1.source = 'activity/ui/dragonBoatFestival/bg/dw_img_lihedi';
            this._tittle_1.string = '超值礼包';
            this._bg_1.node.setPosition(-22, 79);

        }
        else {
            this._bg_1.source = 'activity/ui/midAutumBg/zqhd_img_lbdk';
            this._bg_1.node.setPosition(-22, 64);
            this._tittle_1.string = '赏月礼盒';

        }

        this._updateTabBar();
        if (this._isOpen) {
            this._tabbar.currentIndex = this._curIndex = 0
            this._updateContent()
        }
        else {
            this.close();
        }
    }

    private _updateContent() {
        if (!this._tabbar?.data) {
            // this.close()
            // PopMgr.Ins.show(i18n`活动已结束`)
            return
        }

        let index = this._curIndex
        let giftCode = (<any>this._tabbar.data[index])?.giftCode
        if (!giftCode) {
            // this.close()
            PopMgr.Ins.show(i18n`活动已结束`)
            return
        }
        this._updateBtn()
        this._giftCode = giftCode

        let info = this.info
        // [[code, 商品id, 活动开始后第n天, 奖励, 礼包持续时间, 活动背景图, 入口图标标题]]
        let config = info.config[5]
        for (let index in config) {
            let c = config[index]
            if (c[0] == giftCode) {
                this._curConfig = c
                let rewards: number[][] = c[3]
                let arr: IEntityData[] = []
                rewards.forEach(e => {
                    arr.push({
                        type: e[0],
                        code: e[1],
                        num: e[2],
                    })
                })
                this._list_reward.dataProvider = arr

                let goodId = c[1]
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
                if (goodInfo) {
                    this._btn_buy.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
                } else {
                    this._btn_buy.label.string = i18n`找不到商品信息`
                }
            }

        }

        // this._lb_times.string = this._curConfig[7] ? this._curConfig[7] + i18n("倍") : ""
        this.decorateTimer(this._lb_time)
    }

    protected decorateTimer(lb_time: cc.Label) {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }

        let data = this.data
        let giftsInfo: { code: number, dua: number, st: number }[] = data.giftL || [];
        let endDt = 0
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            let code = item.code

            if (code == this._giftCode) {
                endDt = item.st + item.dua;
            }
        }

        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
        this.timer = setInterval(() => {
            leftTime--
            lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
            if (leftTime < 0) {
                this.updateView()
            }
        }, 1000)
    }

    addEvents() {
        this._btn_left.addListener(BtnEventType.OnTouchTap, this._onBtnLeftTap, this)
        this._btn_right.addListener(BtnEventType.OnTouchTap, this._onBtnRightTap, this)
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnBuyTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        this._btn_left.removeListener(BtnEventType.OnTouchTap, this._onBtnLeftTap, this)
        this._btn_right.removeListener(BtnEventType.OnTouchTap, this._onBtnRightTap, this)
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnBuyTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    private _onBtnBuyTap() {
        let goodId = this._curConfig[1];
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }

        // let data = this.data;
        // let targeted: number[] = []
        // if (data.tasks && (typeof data.tasks != 'object')) {
        //     targeted = data.tasks
        // }
        let giftCode: number = this._curConfig[0];
        if (giftCode) {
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

    private _onBtnRightTap() {
        if (this._curIndex + 1 < this._tabbar.data.length) {
            this._curIndex++
            this._tabbar.setIndex(this._curIndex)
            this._updateContent()
        }
    }

    private _onBtnLeftTap() {
        if (this._curIndex > 0) {
            this._curIndex--
            this._tabbar.setIndex(this._curIndex)
            this._updateContent()
        }
    }




}