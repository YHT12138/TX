/*
 * @Descripttion: 触发礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 13:54:26
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { TriggerGiftsTriggerType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { HeroLO } from "../../../config/HeroLO";
import { ActivityModule } from "../ActivityModule";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { CommonModule } from "../../common/CommonModule";
import { OnRewardGetOrderType } from "../../common/types/OnRewardGetOrderType";
import { OrderCommendType } from "../../common/types/OrderCommendType";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";


@RefClass
export class ActView90 extends ActivityBasePanel {
    private _img_bg: GameSprite;
    private _lb_tip: cc.RichText;
    private _lb_time: cc.Label;
    private _gp_rewards: ScrollerListComponent<any>;
    private _lb_limit: cc.RichText;
    private _btn_buy: CommonButtonComponent;
    private _btn_lastOne: CommonButtonComponent;
    private _btn_nextOne: CommonButtonComponent;
    private _tabBar: TabBarComponent;


    private curUuid = ""
    private curConfig = undefined
    private curIndex = 0
    private tabbarData = []
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView90`
    }

    public init(root: cc.Node) {
        super.init(root)
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        this._lb_tip = this.ResBase.getComponent("lb_tip", cc.RichText);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._lb_limit = this.ResBase.getComponent("lb_limit", cc.RichText);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._btn_lastOne = this.ResBase.getComponent("btn_lastOne", CommonButtonComponent);
        this._btn_nextOne = this.ResBase.getComponent("btn_nextOne", CommonButtonComponent);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);

        this._gp_rewards.setItemComponent(BaseItem)
    }


    public updateView(params) {
        super.updateView(params)

        let info = this.info
        let data = this.data
        if (!info || !data) return

        if (params && params.uuid) {
            this.curUuid = params.uuid
        }

        this._updateTabbar()


    }


    private _updateTabbar() {
        let info = this.info
        let data = this.data
        let serverTime = TimerManager.Ins.getServerTime()
        let arr = []
        let config = info.config

        let gifts = JSON.parse(data.gifts)
        let totalTime = 0
        gifts.forEach(e => {
            for (let index in config[0]) {
                let pool = config[0][index]
                if (pool[0] == e.code) {
                    totalTime = pool[3]
                }
            }
            if (!e.buyDt && serverTime < e.triggerDt + totalTime)
                arr.push(e)
        })
        arr.sort((a: any, b: any) => {
            return a.triggerDt - b.triggerDt
        })

        if (arr.length <= 0) {
            this.close()
        } else {
            if (arr.length > 1) {
                let tabbarData = []
                arr.forEach((e, index) => {
                    tabbarData.push({
                        index: index,
                        uuid: e.uuid,
                        icon: "",
                        iconSelect: "activity/ui/czfl_img_dianliang.png",
                        background: "activity/ui/czfl_img_dianhei.png",
                    })
                })
                this._tabBar.setData(tabbarData)
                this.tabbarData = tabbarData
                this._tabBar.node.active = true
            } else {
                this._tabBar.node.active = false
                this.tabbarData = []
            }
            if (!this.curUuid) {
                this.curUuid = arr[0].uuid
                this.curIndex = 0
            } else {
                let index = -1
                arr.forEach((e, i) => {
                    if (e.uuid == this.curUuid) {
                        index = i
                    }
                })
                if (index < 0) {
                    //买了 没了
                    this.curUuid = arr[0].uuid
                    index = 0
                }
                this.curIndex = index
                if (arr.length > 1)
                    this._tabBar.setIndex(index)
            }
            this._updateInfo()
        }
    }

    private _updateInfo() {
        if (this.timer) clearInterval(this.timer)
        let info = this.info
        let data = this.data
        let config = info.config
        let curCode = 0
        let curData = undefined
        let gifts = JSON.parse(data.gifts) || []
        for (let index in gifts) {
            let item = gifts[index]
            if (item.uuid == this.curUuid) {
                curData = item
                curCode = item.code
                break
            }
        }
        if (!curData) {
            PopMgr.Ins.show(i18n("找不到数据"))
            return
        }
        for (let index in config[0]) {
            let pool = config[0][index]
            if (pool[0] == curCode) {
                this.curConfig = pool
            }
        }
        if (!this.curConfig) {
            PopMgr.Ins.show(i18n("找不到配置"))
            return
        }
        let goodId = this.curConfig[1]
        let rewards = this.curConfig[2]
        let totalTime = this.curConfig[3]

        if (curData.triggerType == TriggerGiftsTriggerType_Common_Enum.TeamLevelUp) {
            this._img_bg.source = `activity/ui/czfl_img_djlbdi.png`
            this._img_bg.node.y = 0
            this._lb_tip.string = i18n`恭喜您升至<color=acfff4>${curData.triggerKey}级</color>，\n获得成长惊喜礼包！`
        } else {
            this._img_bg.source = `activity/ui/czfl_img_sxlbdi.png`
            this._img_bg.node.y = -16.5
            let heroConfig = HeroLO.get(curData.triggerKey)
            let initStar = 0
            if (heroConfig && heroConfig.initStar) {
                initStar = heroConfig.initStar
            }
            this._lb_tip.string = i18n`恭喜您获得<color=acfff4>${initStar}星</color>卡徒，\n获得成长惊喜礼包！`
        }

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            let status = REWARD_STATUS.CANBUY
            if (curData.buyDt) {
                status = REWARD_STATUS.HASBUY
            }
            this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(rewards)

            this._btn_buy.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
        } else {
            PopMgr.Ins.show(i18n("找不到商品信息"))
        }

        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = curData.triggerDt + totalTime - serverTime

        this._lb_time.string = i18n`剩余时间：${TimerManager.Ins.getFormatBySecond1(leftTime)}`;
        this.timer = setInterval(() => {
            leftTime--
            if (leftTime > 0) {
                this._lb_time.string = i18n`剩余时间：${TimerManager.Ins.getFormatBySecond1(leftTime)}`;
            } else {
                clearInterval(this.timer)
                this.updateView(undefined)
            }
        }, 1000)

        this._btn_lastOne.node.active = this.tabbarData.length > 1 && this.curIndex > 0
        this._btn_nextOne.node.active = this.tabbarData.length > 1 && this.curIndex < this.tabbarData.length - 1
    }

    onBtnTap() {
        //没用的活动？
        let goodId = this.curConfig[1]
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"))
            return
        }

        let data = this.data
        let curData = undefined
        let gifts = JSON.parse(data.gifts) || []
        for (let index in gifts) {
            let item = gifts[index]
            if (item.uuid == this.curUuid) {
                curData = item
                break
            }
        }

        if (!curData.buyDt) {
            let uuid = String(curData.uuid)
            RechargeMgr.Ins.purchase(goodInfo, 2, uuid, JSON.stringify({ activityType: this.code, code: uuid }), { activityType: this.code, code: uuid })
        } else {
            PopMgr.Ins.show(i18n("已购买"))
        }
    }

    onTabbarTap(index: number, data: any) {
        if (data) {
            this.curUuid = data.uuid
            this.curIndex = index
            this._updateInfo()
        }
    }

    onBtnLastOneTap() {
        if (this.curIndex > 0) {
            this._tabBar.setIndex(this.curIndex - 1)
        }
    }
    onBtnNextOneTap() {
        if (this.curIndex < this.tabbarData.length - 1) {
            this._tabBar.setIndex(this.curIndex + 1)
        }
    }

    addEvents() {
        super.addEvents()
        this._tabBar.onItemSelectCallback = this.onTabbarTap.bind(this)
        this._btn_lastOne.addListener(BtnEventType.OnTouchTap, this.onBtnLastOneTap, this)
        this._btn_nextOne.addListener(BtnEventType.OnTouchTap, this.onBtnNextOneTap, this)
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.onBtnTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        super.removeEvents()
        if (this.timer) clearInterval(this.timer)
        this._tabBar.onItemSelectCallback = undefined
        this._btn_lastOne.removeListener(BtnEventType.OnTouchTap, this.onBtnLastOneTap, this)
        this._btn_nextOne.removeListener(BtnEventType.OnTouchTap, this.onBtnNextOneTap, this)
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.onBtnTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    onClose() {
        CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, 0, undefined, true)
        super.onClose()
    }
}