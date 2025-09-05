/*
 * @Author: yf
 * @Date: 2021-04-19 15:15:51
 * @LastEditTime: 2022-03-02 11:03:56
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client/assets/scripts/module/gacha/GashaponDetailPanel.ts
 */


import { ListView } from "../../component/ui/list/ListView";
import { GashaponEntryLO } from "../../config/GashaponEntryLO";
import { HeroLO } from "../../config/HeroLO";
import { BTN_COLOR, PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { EEntityType_Common_Enum, GashaponType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { MakeGashaponR_Gashapon_S2C, MakeGashapon_Gashapon_C2S } from "../../proxy/proto/GashaponProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { GashaponProxy } from "../../proxy/proxy/GashaponProxy";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CommonIconWithNumComponent } from "../common/component/CommonIconWithNumComponent";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { OrderCommendType } from "../common/types/OrderCommendType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { RechargeMgr } from "../recharge/RechargeMgr";
import { WalletModule } from "../wallet/WalletModule";
import { GashaponModule } from "./GashaponModule";
import { GashaponResultItemComponent } from "./GashaponResultItemComponent";
import { EGashaEventType } from "./type/EGashaEventType";

@RefClass
export class GashaponResultView extends BasePanel {
    private _haveInfo_item: CommonIconWithNumComponent;
    private _haveInfo_money: CommonIconWithNumComponent;
    // private _reward_item: CommonIconWithNumComponent;
    private _item_temple: cc.Node;
    private _content: cc.Node;
    private _btn_sure: CommonButtonComponent;
    private _cost_1: CommonIconWithNumComponent;
    private _btn_1: CommonButtonComponent;
    private _cost_10: CommonIconWithNumComponent;
    private _btn_10: CommonButtonComponent;
    private _toggle_skip: cc.Toggle;
    // private _gp_top: cc.Node;
    private _gp_bottom: cc.Node;
    private _btn_return: CommonButtonComponent;
    private _gp_otherRewards: ListView;
    private btn_buy: CommonButtonComponent;

    private _cloneObj: cc.Node = undefined
    private _itemPool: cc.Node[] = []
    private _heroList: { type: number; code: number; num: number }[] = []
    // private lastNeedToShowCode: number = 0
    private config = {
        Once: 0,
        Ten: 0,
        Type: 0,
    }
    private s2c: MakeGashaponR_Gashapon_S2C


    public constructor() {
        super()
        this.skinName = `gashapon/gashaponResultView`
    }

    public init(root: cc.Node) {
        super.init(root)

        this._haveInfo_item = this.ResBase.getComponent("haveInfo_item", CommonIconWithNumComponent);
        this._haveInfo_money = this.ResBase.getComponent("haveInfo_money", CommonIconWithNumComponent);
        // this._reward_item = this.ResBase.getComponent("reward_item", CommonIconWithNumComponent);
        this._item_temple = this.ResBase.getNode("item_temple");
        this._content = this.ResBase.getNode("content");
        this._btn_sure = this.ResBase.getComponent("btn_sure", CommonButtonComponent);
        this._cost_1 = this.ResBase.getComponent("cost_1", CommonIconWithNumComponent);
        this._btn_1 = this.ResBase.getComponent("btn_1", CommonButtonComponent);
        this._cost_10 = this.ResBase.getComponent("cost_10", CommonIconWithNumComponent);
        this._btn_10 = this.ResBase.getComponent("btn_10", CommonButtonComponent);
        this.btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);

        // this._gp_top = this.ResBase.getNode("gp_top");
        this._gp_bottom = this.ResBase.getNode("gp_bottom");
        this._btn_return = this.ResBase.getComponent("btn_return", CommonButtonComponent);
        this._gp_otherRewards = this.ResBase.getComponent("gp_otherRewards", ListView);

        this._cloneObj = cc.instantiate(this._item_temple)
        this._item_temple.active = false
    }

    public initRunData() {
        this._recycleItems()
        this._heroList = []
    }


    public updateView(params: { s2c: MakeGashaponR_Gashapon_S2C, c2s: MakeGashapon_Gashapon_C2S, skipEffect?: boolean }) {
        this._btn_1.blockClickEvent = false
        this._btn_10.blockClickEvent = false
        let s2c = params.s2c
        this.s2c = s2c
        let config = GashaponEntryLO.store.getValues()
        let entryCode = params.c2s.entryCode
        let type = 0
        let subType = 0
        for (let key in config) {
            let item = config[key]
            if (item.code == entryCode) {
                type = item.type
                subType = item.subType
                this.config.Type = type
            }
        }
        for (let key in config) {
            let item = config[key]
            if (item.type == type && item.subType == subType) {
                if (item.times == 1)
                    this.config.Once = item.code
                else if (item.times == 10)
                    this.config.Ten = item.code
            }
        }
        if (params.skipEffect === true || params.skipEffect === false) {
            this._toggle_skip.isChecked = params.skipEffect
        }
        //碎片加英雄
        let heroList = s2c.clientReward.heros as (List<any>) || new List()
        let itemList = s2c.clientReward.items as (List<any>) || new List()
        let rewards: any = heroList.concat(itemList)
        let topRewards = []
        let otherRewards = []
        for (let i = 0; i < rewards.length; i++) {
            let configItem = null
            let type = null
            if (rewards[i] instanceof Hero_GameDef_S2C) {
                configItem = HeroLO.get(rewards[i].code);
                type = EEntityType_Common_Enum.EEntityTypeHero
            }
            else {
                configItem = rewards[i]
                type = configItem.type
            }

            let data = { type: type, code: configItem.code, num: rewards[i].num ? rewards[i].num : 1 }
            if (i < 10) {
                topRewards.push(data)
            } else {
                otherRewards.push(data)
            }
        }

        this._gp_otherRewards.node.removeAllChildren()
        this._gp_otherRewards.node.width = 0
        this._gp_otherRewards.node.active = false
        this._gp_otherRewards.dataProvider = otherRewards

        this._beforeShow()
        this._recycleItems()
        if (topRewards.length > 1) {
            this._item_temple.active = false
            //10连
            this._heroList = topRewards
            this._showNext()
        } else if (topRewards.length > 0) {
            this._item_temple.active = true
            let item = this._item_temple
            let component = item.getComponent(GashaponResultItemComponent)
            component.data = { vo: { type: topRewards[0].type, code: topRewards[0].code } }
            if (this._toggle_skip.isChecked) {
                this._showNext()
            } else {
                component.beforeAddToStage()
                component.playEffect()
            }
        }

    }

    public updateInfos() {
        let type = this.config.Type
        {
            let config = GashaponEntryLO.store.getValues().filter(e => {
                return e.type == type && e.times == 1
            })[0]

            let itemEnought = false
            let itemCost = config.itemCosts.entites.get(0);
            this._haveInfo_item.setData({ typeCodeNum: [itemCost.type, itemCost.code, itemCost.hasNum], showBackground: true })
            if (itemCost.hasNum >= itemCost.num) {

                this._cost_1.data = { typeCodeNum: [itemCost.type, itemCost.code, itemCost.num] }
                itemEnought = true
            }

            if (config.moneyCosts && config.moneyCosts.entites.length > 0) {
                let moneyCost = config.moneyCosts.entites.get(0);
                this._haveInfo_money.setData({ typeCodeNum: [moneyCost.type, moneyCost.code, moneyCost.hasNum], showBackground: true })
                if (!itemEnought) {
                    this._cost_1.data = moneyCost;
                }
                this._haveInfo_money.node.active = true
                this._haveInfo_item.node.x = -100
            } else {
                if (!itemEnought) {
                    this._cost_1.data = { typeCodeNum: [itemCost.type, itemCost.code, itemCost.num] }
                }
                this._haveInfo_money.setData(undefined)
                this._haveInfo_money.node.active = false
                this._haveInfo_item.node.x = 0
            }


            let info = GashaponModule.Ins.getInfoByType(this.config.Type)
            if (info && info.freeTimes > 0) {
                this._cost_1.node.active = false
                this._btn_1.color = BTN_COLOR.BLUE
                this._btn_1.string = i18n('免 费')
            } else {
                this._cost_1.node.active = true
                this._btn_1.color = BTN_COLOR.YELLOW
                this._btn_1.string = i18n('召 唤')
            }
        }
        {
            let config = GashaponEntryLO.store.getValues().filter(e => {
                return e.type == type && e.times == 10
            })[0]
            let itemEnought = false
            if (config.itemCosts.checkEnough()) {
                this._cost_10.data = config.itemCosts.entites.get(0)
                itemEnought = true
            }

            if (config.moneyCosts && config.moneyCosts.checkEnough()) {
                if (!itemEnought) {
                    this._cost_10.data = config.moneyCosts.entites.get(0)
                }
            } else if (!itemEnought) {
                this._cost_10.data = config.itemCosts.entites.get(0)
            }
        }
    }

    private _beforeShow() {
        this._haveInfo_item.node.active = false
        this._haveInfo_money.node.active = false
        // this._gp_top.active = false
        this._gp_bottom.active = false
        this._btn_return.node.active = false
    }

    private _showNext() {
        if (this._heroList.length > 0) {
            let data = this._heroList.shift()
            let item = this._getOneItem()
            let component = item.getComponent(GashaponResultItemComponent)
            component.data = { vo: { type: data.type, code: data.code, num: data.num } }

            if (this._toggle_skip.isChecked) {
                this._content.addChild(item)
                //先updateView后addEvent 收不到事件
                this._showNext()
                // GashaponModule.Ins.dispatchEvent(EGashaEventType.ONE_ITEM_SHOW_DONE)
            } else {
                component.beforeAddToStage()
                this._content.addChild(item)
                component.playEffect()
            }
        } else {
            this._onShowDone()
        }
    }

    private _onShowDone() {
        this._haveInfo_item.node.active = true
        this._haveInfo_money.node.active = !!this._haveInfo_money.data
        // this._gp_top.active = !!this._reward_item.data
        this._gp_bottom.active = true
        this._btn_return.node.active = true
        this._gp_otherRewards.node.active = true
        this.updateInfos()
        this.s2c = undefined
    }

    private _getOneItem(): cc.Node {
        if (this._itemPool.length > 0) {
            return this._itemPool.pop()
        } else {
            let item = cc.instantiate(this._cloneObj)
            return item
        }
    }

    private _recycleItems() {
        let children = this._content.children
        children.forEach(e => {
            this._itemPool.push(e)
        })
        this._content.removeAllChildren()
    }

    private onGashaponeCallBack(source: any, args: any[]) {
        //可能会update2次
        // if (this._heroList.length > 0) return
        // this.updateView({
        //     s2c: args[0],
        //     c2s: args[1]
        // })
    }

    private onGashaponeError() {
        this._btn_1.blockClickEvent = false
        this._btn_10.blockClickEvent = false
    }

    public jumpRecharge() {
        //审核服配置 屏蔽充值界面
        if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            RechargeMgr.Ins.openRechargeView();
        }
    }

    MakeGashaponRequest1() {
        let type = this.config.Type
        let config = GashaponEntryLO.store.getValues().filter(e => {
            return e.type == type && e.times == 1
        })[0]

        let enought = false
        let itemCosts = config.itemCosts
        if (itemCosts && itemCosts.checkEnough(false)) {
            enought = true
        }
        if (!enought) {
            let moneyCosts = config.moneyCosts
            if (moneyCosts && moneyCosts.checkEnough(true)) {
                enought = true
            } else {
                itemCosts.checkEnough(true)
                return
            }
        }

        if (type == GashaponType_Common_Enum.High && SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Gashapon)) {
            let info = GashaponModule.Ins.getInfoByType(GashaponType_Common_Enum.High)
            let times = info.dailyHTimes
            if (times >= 50) {
                PopMgr.Ins.show(i18n("每日招募上限次数为50次"))
                return
            }
        }

        let c2s = new MakeGashapon_Gashapon_C2S();
        c2s.entryCode = this.config.Once;
        GashaponModule.Ins.dispatchEvent(EGashaEventType.MAKE_GASHA)
        GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked]);
        // CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true)
        this._btn_1.blockClickEvent = true
        this._btn_10.blockClickEvent = true
        if (!this._toggle_skip.isChecked) {
            this.close()
        }
        CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, Number.MAX_VALUE, undefined, true)
    }

    MakeGashaponRequest10() {
        let type = this.config.Type
        let config = GashaponEntryLO.store.getValues().filter(e => {
            return e.type == type && e.times == 10
        })[0]

        let enought = false
        let itemCosts = config.itemCosts
        if (itemCosts && itemCosts.checkEnough(false)) {
            enought = true
        }
        if (!enought) {
            let moneyCosts = config.moneyCosts
            if (moneyCosts && moneyCosts.checkEnough(true)) {
                enought = true
            } else {
                itemCosts.checkEnough(true)
                return
            }
        }

        if (type == GashaponType_Common_Enum.High && SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Gashapon)) {
            let info = GashaponModule.Ins.getInfoByType(GashaponType_Common_Enum.High)
            let times = info.dailyHTimes
            if (times >= 40) {
                PopMgr.Ins.show(i18n("每日招募上限次数为50次"))
                return
            }
        }

        let c2s = new MakeGashapon_Gashapon_C2S();
        c2s.entryCode = this.config.Ten;
        GashaponModule.Ins.dispatchEvent(EGashaEventType.MAKE_GASHA)
        GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked]);
        // CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true)
        this._btn_1.blockClickEvent = true
        this._btn_10.blockClickEvent = true
        if (!this._toggle_skip.isChecked) {
            this.close()
        }
        CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, Number.MAX_VALUE, undefined, true)
    }

    public addEvents() {
        this._btn_sure.addListener(BtnEventType.OnTouchTap, this.close.bind(this), this);
        this._btn_return.addListener(BtnEventType.OnTouchTap, this.close.bind(this), this);
        this.btn_buy.addListener(BtnEventType.OnTouchTap, this.jumpRecharge, this);
        this._btn_1.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)

        GashaponModule.Ins.addListener(EGashaEventType.ONE_ITEM_SHOW_DONE, this._showNext, this)
        GashaponModule.Ins.addListener(EGashaEventType.GASHA_RESPONSE, this.onGashaponeCallBack, this)
        GashaponModule.Ins.addListener(EGashaEventType.GASHA_RESPONSE_ERR, this.onGashaponeError, this)

        WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateInfos, this);
    }

    public removeEvents() {
        this._btn_sure.removeListener(BtnEventType.OnTouchTap, this.close.bind(this), this);
        this._btn_return.removeListener(BtnEventType.OnTouchTap, this.close.bind(this), this);
        this.btn_buy.removeListener(BtnEventType.OnTouchTap, this.jumpRecharge, this);
        this._btn_1.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)
        this._recycleItems()
        GashaponModule.Ins.removeListener(EGashaEventType.ONE_ITEM_SHOW_DONE, this._showNext, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GASHA_RESPONSE, this.onGashaponeCallBack, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GASHA_RESPONSE_ERR, this.onGashaponeError, this)
        WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateInfos, this);
    }


    close() {
        super.close()
        CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, Number.MAX_VALUE, undefined, true)

    }
}

