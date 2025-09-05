import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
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
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView381 extends ActivityBasePanel {
    // private _lb_times: cc.Label;
    private _list_reward: ScrollerListComponent<IEntityData>;
    private _lb_time: cc.Label;
    private _btn_buy: CommonButtonComponent;
    private _tabbar: TabBarComponent;
    private _btn_close: CommonButtonComponent;
    private _btn_left: CommonButtonComponent;
    private _btn_right: CommonButtonComponent;
    private _bg: GameSprite;
    private _tittle_1: GameLabel;

    private _curConfig: any
    private _giftCode = 0
    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/381/ActView381";
    }


    public init(root: cc.Node) {
        super.init(root)
        // this._lb_times = this.ResBase.getComponent("lb_times", cc.Label);
        this._list_reward = this.ResBase.getComponent("list_reward", ScrollerListComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_left = this.ResBase.getComponent("btn_left", CommonButtonComponent);
        this._btn_right = this.ResBase.getComponent("btn_right", CommonButtonComponent);
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._tittle_1 = this.ResBase.getComponent("tittle_1", GameLabel);


        this._list_reward.setItemComponent(BaseItem)
    }



    protected decorateTitleImg(imgNode: GameSprite) {
        let config = ActivityModule.Ins.getInfo(this.code)
        let source = config.config[0][5]
        if (source) {
            imgNode.source = "ext_ui/activity/title/" + source
        }
    }

    private _updateTabBar(): void {
        let data = this.data;

        let serverTime = TimerManager.Ins.getServerTime();
        let targeted: number[] = data.targeted || [];
        let giftsInfo: number[][] = data.giftL || [];
        let dataList = []
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            let code = item[0]
            let endDt = item[1]
            if (targeted.indexOf(code) !== -1) continue;
            if (endDt < serverTime) continue;

            dataList.push({
                icon: 'activity/ui/381/auto/xsth_img_xingxing2',
                iconSelect: 'activity/ui/381/auto/xsth_img_xingxing1',
                index: 0,
                notAllowTap: true,
                giftCode: code,
                endDt: endDt,
            });
        }
        if (dataList.length <= 0) {
            this.close();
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
        super.updateView(params)
        this.decorateTitleImg(this._bg)
        //@ts-ignore
        if (this.code == 1381) {
            this._tittle_1.node.active = true;
            let e = ActivityConfig.Ins.getActivityImg(this.code);
            this._tittle_1.string = JSON.parse(e.des_title)[0];
            this._tittle_1.node.y = 65;
        }
        else {
            this._tittle_1.node.active = false;
        }
        this._updateTabBar()
        this._tabbar.currentIndex = this._curIndex = 0
        this._updateContent()
    }

    private _updateContent() {
        this._updateBtn()

        let index = this._curIndex
        let giftCode = (<any>this._tabbar.data[index])?.giftCode
        if (!giftCode) {
            this.close()
            PopMgr.Ins.show(i18n`活动已结束`)
            return
        }
        this._giftCode = giftCode

        let info = this.info
        // [[code, 商品id, 活动开始后第n天, 奖励, 礼包持续时间, 活动背景图, 入口图标标题]]
        let config = info.config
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


    // protected decorateTimer(lb_time: cc.Label) {
    //     if (this.timer) {
    //         clearInterval(this.timer)
    //         this.timer = 0
    //     }

    //     let data = this.data
    //     let giftsInfo: number[][] = data.giftL || [];
    //     let endDt = 0
    //     for (let index in giftsInfo) {
    //         let item = giftsInfo[index]
    //         let code = item[0]

    //         if (code == this._giftCode) {
    //             endDt = item[1]
    //         }
    //     }

    //     let serverTime = TimerManager.Ins.getServerTime()
    //     let leftTime = endDt - serverTime
    //     lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
    //     this.timer = setInterval(() => {
    //         leftTime--
    //         lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
    //         if (leftTime < 0) {
    //             this.updateView()
    //         }
    //     }, 1000)
    // }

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

        let targeted = this.data.targeted || [];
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