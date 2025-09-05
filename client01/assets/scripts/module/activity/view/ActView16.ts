import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel"
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-23 10:07:44
 * @LastEditors: yf
 * @LastEditTime: 2022-08-23 11:13:17
 */
@RefClass
export class ActView16 extends ActivityBasePanel {
    private _img_bg: GameSprite;
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _lb_time: cc.Label;
    private _btn_close: CommonButtonComponent;
    private _btn_buy: CommonButtonComponent;
    private _spine1: GameSpine;
    private _spine2: GameSpine;
    private _spine3: GameSpine;


    private _curConfig: any
    private _giftCode = 0
    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/ActView16";
    }


    public init(root: cc.Node) {
        super.init(root)

        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._list_rewards.setItemComponent(BaseItem)

        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine3 = this.ResBase.getComponent("spine3", GameSpine);
    }

    public initRunData() {
        this._spine1.play("ui_fudai_1", false, true)

        this._spine2.source = `activity/ui/16/spine/ui_fudai_2_01/ui_fudai_2_01`
        this._spine2.play("ui_fudai_2_01", true, true)

        this._spine3.source = `activity/ui/16/spine/ui_fudai_2_02/ui_fudai_2_02`
        this._spine3.play("ui_fudai_2_02", true, true)
    }

    public updateView(params?) {
        super.updateView(params)
        let data = this.data

        let serverTime = TimerManager.Ins.getServerTime();
        let targeted: number[] = data.targeted || [];
        let giftsInfo: number[][] = data.giftL || [];

        if (params && params.giftCode) {
            this._giftCode = params.giftCode
        }
        let giftCode = this._giftCode
        if (targeted.indexOf(giftCode) >= 0) {
            //买了 关界面
            giftCode = 0
        };
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            if (item[0] == giftCode) {
                let endDt = item[1]
                if (endDt < serverTime) {
                    //过期了 关界面
                    giftCode = 0
                    break
                }
            }
        }

        if (giftCode) {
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
                    this._list_rewards.dataProvider = arr

                    let goodId = c[1]
                    let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
                    if (goodInfo) {
                        this._btn_buy.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
                    } else {
                        this._btn_buy.label.string = i18n`找不到商品信息`
                    }
                }

            }
        } else {
            this.close()
            return
        }

        if (this._curConfig) {
            this._img_bg.source = `activity/ui/16/${this._curConfig[5]}`
        } else {
            PopMgr.Ins.show(i18n`活动已结束`)
            this.close()
        }

        this.decorateTimer(this._lb_time)
    }

    addEvents() {
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnBuyTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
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

}