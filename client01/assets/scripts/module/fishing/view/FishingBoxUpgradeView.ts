/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:20:38
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-10 17:22:39
 */


import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { FishingBoxUpgradeLO } from "../../../config/FishingBoxUpgradeLO";
import { FISH_TYPE_NAME } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EFishEquipType_Fishing_Enum, GetProgressRewardsR_Fishing_S2C } from "../../../proxy/proto/FishingProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleLabelItemRenderComponent } from "../../common/component/itemRender/SimpleLabelItemRenderComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";
import { FishingBoxView } from "./FishingBoxView";
const { ccclass, property } = cc._decorator;

@RefClass
export class FishingBoxUpgradeView extends BasePanel {

    private _btn_help: GameButton;
    private _btn_add_speed: GameButton;
    private _btn_reduce_time: GameButton;
    private _node_leftTime: cc.Node;
    private _btn_upgrade: GameButton;
    private _node_pre_upgrade: cc.Node;
    private _listview: ListView;
    private _node_upgrading: cc.Node;
    private _progressBar: cc.ProgressBar;;
    private _lb_leftTime: cc.Label;
    private _resourceBar: ResourceBarComponent;
    private _btn_buy: ColorCostBtnComponent;
    private _nextLevel: cc.Label;
    private _curLevel: cc.Label;
    private _maxLevel_img: cc.Label;
    private _btn_close: CommonButtonComponent;
    private _getRewardList: cc.Node;
    private _propItem: cc.Node;
    private _lb_stepTip: cc.Label;

    private _isMaxLevel: boolean = false

    private rewardFunc1: Function = this.getRewardFunc.bind(this, 1);
    private rewardFunc2: Function = this.getRewardFunc.bind(this, 2);
    private rewardFunc3: Function = this.getRewardFunc.bind(this, 3);
    private rewardFunc4: Function = this.getRewardFunc.bind(this, 4);
    private rewardFunc5: Function = this.getRewardFunc.bind(this, 5);

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingBoxUpgradeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._listview = this.ResBase.getComponent("listview", ListView);
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._btn_add_speed = this.ResBase.getComponent("btn_add_speed", GameButton);
        this._btn_reduce_time = this.ResBase.getComponent("btn_reduce_time", GameButton);
        this._node_leftTime = this.ResBase.getNode("node_leftTime");
        this._btn_upgrade = this.ResBase.getComponent("btn_upgrade", GameButton);
        this._btn_buy = this.ResBase.getComponent("btn_buy", ColorCostBtnComponent);
        this._node_pre_upgrade = this.ResBase.getNode("node_pre_upgrade");
        this._node_upgrading = this.ResBase.getNode("node_upgrading");
        this._progressBar = this.ResBase.getComponent("progressBar", cc.ProgressBar);
        this._lb_leftTime = this.ResBase.getComponent("lb_leftTime", cc.Label);
        this._nextLevel = this.ResBase.getComponent("nextLevel", cc.Label);
        this._curLevel = this.ResBase.getComponent("curLevel", cc.Label);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._maxLevel_img = this.ResBase.getComponent("maxLevel_img", cc.Label);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._getRewardList = this.ResBase.getNode("getRewardList");
        this._propItem = this.ResBase.getNode("propItem");
        this._lb_stepTip = this.ResBase.getComponent("lb_stepTip", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_buy.addListener(BtnEventType.OnTouchEnd, this._onClickBuyBtn, this)
        this._btn_upgrade.addListener(BtnEventType.OnTouchEnd, this._onClickUpgradeBtn, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._onClickHelpBtn, this)
        this._btn_add_speed.addListener(BtnEventType.OnTouchEnd, this._onClickAddSpeedBtn, this)
        this._btn_reduce_time.addListener(BtnEventType.OnTouchEnd, this._onClickReduceBtn, this)

        FishingModule.Ins.addListener(FishingEventType.FishingBoxLevelWaiting, this._onBoxUpdateSuccess, this)
        FishingModule.Ins.addListener(FishingEventType.FishingBoxLevelUpdate, this._onBoxUpdateSuccess, this)
        FishingModule.Ins.addListener(FishingEventType.FishingBoxProgressUpdate, this._onBoxUpdateSuccess, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_buy.removeListener(BtnEventType.OnTouchEnd, this._onClickBuyBtn, this)
        this._btn_upgrade.removeListener(BtnEventType.OnTouchEnd, this._onClickUpgradeBtn, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._onClickHelpBtn, this)
        this._btn_add_speed.removeListener(BtnEventType.OnTouchEnd, this._onClickAddSpeedBtn, this)
        this._btn_reduce_time.removeListener(BtnEventType.OnTouchEnd, this._onClickReduceBtn, this)
        FishingModule.Ins.removeListener(FishingEventType.FishingBoxLevelUpdate, this._onBoxUpdateSuccess, this)

        FishingModule.Ins.removeListener(FishingEventType.FishingBoxLevelWaiting, this._onBoxUpdateSuccess, this)
        FishingModule.Ins.removeListener(FishingEventType.FishingBoxProgressUpdate, this._onBoxUpdateSuccess, this)

        TimeMgr.Ins.remove(this._updateInterval)
    }

    private _onBoxUpdateSuccess() {
        this.updateView()
        UIMgr.Ins.updateView(FishingBoxView)
    }

    private _onClickBuyBtn() {
        // FishingProxy.Ins.UpProgressRequest()
    }

    private _onClickUpgradeBtn() {
        if (this._isMaxLevel) {
            PopMgr.Ins.show("当前置物坊已满级");
            return
        }

        let fishingInfo = FishingModule.Ins.fishingInfo
        let progressList = FishingModule.Ins.fishBoxProgressMap.getValue(fishingInfo.level)

        let ret = progressList.some(cfg => {
            return FishingModule.Ins.fishingInfo.targetList.indexOf(cfg.code) == -1 && cfg.rewards && cfg.rewards.length > 0
        });

        if (ret) {
            PopMgr.Ins.show("当前等级有奖励未领取");
            return;
        }
        FishingProxy.Ins.UpLevelRequest()
    }

    private _onClickHelpBtn() {
        PopMgr.Ins.addMidMsg('TODO')
    }

    private _onClickAddSpeedBtn() {
        PopMgr.Ins.addMidMsg('TODO')
    }

    private _onClickReduceBtn() {
        PopMgr.Ins.addMidMsg('TODO')
    }

    private getRewardFunc(index) {
        let fishingInfo = FishingModule.Ins.fishingInfo
        let progressList = FishingModule.Ins.fishBoxProgressMap.getValue(fishingInfo.level)
        FishingProxy.Ins.GetProgressRewardsRequest({ code: progressList.get(index).code }, [(s2c: GetProgressRewardsR_Fishing_S2C) => {
            this.updateView()
        }]);
    }

    // 升级间隔
    private _updateDt: number = 0;
    private _updateInterval: number = 0;
    public initRunData(args: { type: EFishEquipType_Fishing_Enum }) {
        super.initRunData();
    }

    private _refreshUpdateTime() {
        if (this._updateDt >= 0) {
            this._lb_leftTime.string = TimerManager.Ins.getFormatBySecond1(this._updateDt)
        }
        this._updateDt--
        if (this._updateDt < 0) {
            this._updateDt = 0;
            FishingProxy.Ins.GetFishingSystemInfoRequest()
        }
    }


    public updateView(arg?: any): void {
        super.updateView(arg);
        this._resourceBar.setData({
            data: [
                [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeFishGoldMoney, true],
            ],
        });

        let fishingInfo = FishingModule.Ins.fishingInfo
        if (fishingInfo.upLevelDt > 0) {
            if (fishingInfo.upLevelDt < TimerManager.Ins.getServerTime()) {
                FishingProxy.Ins.GetFishingSystemInfoRequest()
            } else {
                this._updateDt = fishingInfo.upLevelDt - TimerManager.Ins.getServerTime()
                TimeMgr.Ins.remove(this._updateInterval)
                this._updateInterval = TimeMgr.Ins.callInterval(1, this._refreshUpdateTime.bind(this), this)
            }
        }

        let dataList: any[] = [];
        let nextLevel = fishingInfo.level + 1
        let curBoxCfg = FishingBoxUpgradeLO.get(fishingInfo.level)
        let nextBoxCfg = FishingBoxUpgradeLO.get(nextLevel)
        this._isMaxLevel = !nextBoxCfg
        this._curLevel.string = 'Lv.' + fishingInfo.level + ''
        this._nextLevel.string = 'Lv.' + nextLevel + ''
        if (nextBoxCfg) {
            curBoxCfg.fishCfg.forEach((element, index) => {
                let fishType = element[0]
                let fishNum = element[1]
                let nextFishNum = nextBoxCfg.fishCfg[index][1]
                dataList.push({
                    name: `${FISH_TYPE_NAME[fishType]}:`,
                    curValue: `${fishNum}`,
                    nextValue: `${nextFishNum}`,
                    nextlabelColor: nextFishNum > fishNum ? cc.color(49, 158, 20) : cc.color(205, 135, 79)
                })
            });
            this._listview.setItemComponents([SimpleLabelItemRenderComponent]);
            this._listview.dataProvider = dataList;
        }

        this._node_pre_upgrade.active = fishingInfo.upLevelDt <= 0
        this._node_upgrading.active = fishingInfo.upLevelDt > 0

        let progressList = FishingModule.Ins.fishBoxProgressMap.getValue(fishingInfo.level)

        let costs = progressList.get(fishingInfo.progress).costs as any
        costs = JSON.parse(costs);

        if (costs[0] && costs[0][0]) {
            this._btn_buy.cost = { type: costs[0][0], code: costs[0][1], num: costs[0][2] }
        }

        let maxProgress = progressList.length - 1
        this._progressBar.progress = fishingInfo.progress / maxProgress;

        this._btn_buy.node.active = fishingInfo.progress != maxProgress
        this._btn_upgrade.node.active = fishingInfo.progress == maxProgress

        this._btn_buy.node.getChildByName('red_dot').active = this._btn_buy.node.active && EntityDataLoader.Ins.checkEnough(costs)

        this._lb_stepTip.string = `提升${maxProgress}星后，置物坊可进行升级`

        while (this._getRewardList.children.length > maxProgress) {
            this._getRewardList.removeChild(this._getRewardList.children[0])
        }

        while (this._getRewardList.children.length < maxProgress) {
            let node = this._getRewardList.getChildByName("propItem")
            this._getRewardList.addChild(cc.instantiate(node))
        }

        for (let index = 1; index <= maxProgress; index++) {
            const element = this._getRewardList.children[index - 1];
            let progressCfg = progressList.get(index);
            let reward = progressCfg.rewards as any
            reward = JSON.parse(reward);
            let propBtn = element.getChildByName('propBtn')
            let btn = propBtn.getComponent(GameButton)
            let baseItem = propBtn.getChildByName('base_item').getComponent(BaseItem);

            btn.removeListener(BtnEventType.OnTouchTap, this[`rewardFunc${index}`], this)
            btn.addListener(BtnEventType.OnTouchTap, this[`rewardFunc${index}`], this)

            if (reward) {
                let loader = EntityDataLoader.Ins.getRewardList(reward).entites[0]
                baseItem.loader = loader
            }
            baseItem.touchEnable = index > fishingInfo.progress
            propBtn.getChildByName('img_got').active = index <= fishingInfo.progress && fishingInfo.targetList?.indexOf(progressCfg.code) != -1
            propBtn.getChildByName('ui_kelingqu').active = index <= fishingInfo.progress && fishingInfo.targetList?.indexOf(progressCfg.code) == -1
            element.getChildByName('star').getComponent(GameSprite).source = index <= fishingInfo.progress ? 'treasure/ui/bx_img_xingximg1' : 'treasure/ui/bx_img_xingximg2'
        }

        this._getRewardList.getComponent(cc.Layout).spacingX = 9.5
        if (maxProgress == 3) {
            this._getRewardList.getComponent(cc.Layout).spacingX = 50
        } else if (maxProgress == 4) {
            this._getRewardList.getComponent(cc.Layout).spacingX = 15
        }
    }

}