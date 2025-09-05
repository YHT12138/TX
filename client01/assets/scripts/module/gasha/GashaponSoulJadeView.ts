import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { EEntityType_Common_Enum, GashaponType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { IEntityData } from "../common/entites/base/IEntityData";
import { GashaponConfig } from "./type/GashaConfig";
import { GashaponEntryLO } from "../../config/GashaponEntryLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { GashaponModule } from "./GashaponModule";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { GashaponSoulJadeRewardBoxComp, GashaponSoulJadeRewardBoxCompVo, GashaponSoulJadeRewardBox } from "./component/GashaponSoulJadeRewardBoxComp";
import { GashaponTimesLO } from "../../config/GashaponTimesLO";
import { GameLabel } from "../../extension/game/GameLabel";
import { EGashaEventType } from "./type/EGashaEventType";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { MakeGashapon_Gashapon_C2S } from "../../proxy/proto/GashaponProto";
import { GashaponProxy } from "../../proxy/proxy/GashaponProxy";
import { CostList } from "../common/entites/base/CostList";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { List } from "../../extension/basecore/List";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ListView } from "../../component/ui/list/ListView";
import { GashaponItemsLO } from "../../config/GashaponItemsLO";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { UIMgr } from "../../core/manager/UIMgr";
import { ActivityModule } from "../activity/ActivityModule";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";

/**
        hTimes = self._hTimes, -- 总次数
        progress = self._timesNum, -- 进度奖励累计次数
        dailyHTimes = self._luckyNum, -- 幸运值
        freeTimes = self._dailyDiamondTime, -- 今日魂玉抽取次数
 */

@RefClass
export class GashaponSoulJadeView extends BaseView {
    private _btn_1: ColorCostBtnComponent;
    private _btn_10: ColorCostBtnComponent;
    private _resourceBarComponent: ResourceBarComponent;
    private _progressBar: commonProgressBar;
    private _gachaNumLabel: GameLabel;
    private _toggle_useMoney: cc.Toggle;
    private _btn_close: GameButton;
    private _toggle_skip: cc.Toggle;
    private _todayNumLabel: GameLabel;
    private _luckyProgressBar: commonProgressBar;
    private _lucky_rewards: ListView;
    private _btn_help: GameButton;
    private _btn_gift: GameButton;
    private _giftShow: GameSprite;
    private _giftSpine: GameSpine;


    private reward_box_1: GashaponSoulJadeRewardBoxComp;
    private reward_box_2: GashaponSoulJadeRewardBoxComp;
    private reward_box_3: GashaponSoulJadeRewardBoxComp;
    private reward_box_4: GashaponSoulJadeRewardBoxComp;
    private reward_box_5: GashaponSoulJadeRewardBoxComp;

    private m_reward_box_list: GashaponSoulJadeRewardBoxComp[];
    private _curType = GashaponType_Common_Enum.SoulJade

    private maxNum = 10;

    public constructor() {
        super()
        this.skinName = `gacha/prefabs/gashaponSoulJadeView`
        this.isOpaque = true;
    }

    public init(root: cc.Node) {
        super.init(root)
        this._btn_1 = this.ResBase.getComponent("btn_1", ColorCostBtnComponent);
        this._btn_10 = this.ResBase.getComponent("btn_10", ColorCostBtnComponent);
        this._resourceBarComponent = this.ResBase.getComponent<ResourceBarComponent>("resourceBar", ResourceBarComponent);
        this._progressBar = this.ResBase.getComponent("progressBar", commonProgressBar);
        this._gachaNumLabel = this.ResBase.getComponent("gachaNumLabel", GameLabel);
        this._toggle_useMoney = this.ResBase.getComponent("toggle_useMoney", cc.Toggle);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        this._todayNumLabel = this.ResBase.getComponent("todayNumLabel", GameLabel);
        this._luckyProgressBar = this.ResBase.getComponent("luckyProgressBar", commonProgressBar);
        this._lucky_rewards = this.ResBase.getComponent("lucky_rewards", ListView);
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._btn_gift = this.ResBase.getComponent("btn_gift", GameButton);
        this._giftShow = this.ResBase.getComponent("giftShow", GameSprite);
        this._giftSpine = this.ResBase.getComponent("giftSpine", GameSpine);

        this.reward_box_1 = this.ResBase.getComponent("reward_box_01", GashaponSoulJadeRewardBoxComp);
        this.reward_box_2 = this.ResBase.getComponent("reward_box_02", GashaponSoulJadeRewardBoxComp);
        this.reward_box_3 = this.ResBase.getComponent("reward_box_03", GashaponSoulJadeRewardBoxComp);
        this.reward_box_4 = this.ResBase.getComponent("reward_box_04", GashaponSoulJadeRewardBoxComp);
        this.reward_box_5 = this.ResBase.getComponent("reward_box_05", GashaponSoulJadeRewardBoxComp);

        this.m_reward_box_list = [this.reward_box_1, this.reward_box_2, this.reward_box_3, this.reward_box_4, this.reward_box_5];

        this._toggle_useMoney.isChecked = true;

        this._btn_1.string = i18n("开启1次")
        this._btn_1.color = BTN_COLOR.BLUE
        this._btn_10.string = i18n("开启10次")

        this._giftSpine.node.active = false;

        //默认不勾选
        this._toggle_skip.isChecked = false
        let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
        if (loaclData.length == 0) {
            //将数据存入
            loaclData.clear();
            loaclData.push(this._toggle_skip.isChecked);
            UserCacheMgr.Ins.saveData('GashponToggleText', loaclData)
        }
        else {
            let localToggleState = loaclData[0];
            this._toggle_skip.isChecked = localToggleState
        }

    }

    protected addEvents(): void {
        GashaponModule.Ins.addListener(EGashaEventType.INFO_UPDATE, this.updateView, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._toggle_useMoney.node.on('toggle', this.updateBtn, this);
        this._toggle_skip.node.on('toggle', this.toggleSkipCallBack, this)
        this._btn_1.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onClickHelp, this)
        this._btn_gift.addListener(BtnEventType.OnTouchTap, this.onClickGift, this)



        this.reward_box_1.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_2.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_3.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_4.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_5.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);

        GashaponModule.Ins.addListener(EGashaEventType.GashaponOnce, this.gashaponOnceCallBack, this)
        GashaponModule.Ins.addListener(EGashaEventType.GashaponTen, this.GashaponTenCallBack, this)


    }

    protected removeEvents(): void {
        GashaponModule.Ins.addListener(EGashaEventType.INFO_UPDATE, this.updateView, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._toggle_useMoney.node.off('toggle', this.updateBtn, this);
        this._toggle_skip.node.off('toggle', this.toggleSkipCallBack, this)
        this._btn_1.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onClickHelp, this)
        this._btn_gift.removeListener(BtnEventType.OnTouchTap, this.onClickGift, this)

        this.reward_box_1.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_2.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_3.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_4.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
        this.reward_box_5.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);

        GashaponModule.Ins.removeListener(EGashaEventType.GashaponOnce, this.gashaponOnceCallBack, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GashaponTen, this.GashaponTenCallBack, this)

    }

    closeView() {
        // if (this._playing) {
        //     return
        // }
        this.close()
    }

    private _costInfo: IEntityData;

    public initRunData() {
        this._curType = GashaponType_Common_Enum.SoulJade
        let gashaConfig = this.getGashaponConfig();
        let config = GashaponEntryLO.get(gashaConfig.Once)
        this._costInfo = config.itemCosts && config.itemCosts.entites.get(0);

        // 幸运奖
        let rewardList = []
        GashaponItemsLO.store.foreach((key, value) => {
            if (value.poolCode == config.luckyPoolCode) {
                let temp = value.reward.entites.get(0);
                rewardList.push({
                    type: temp.type,
                    code: temp.code,
                    num: temp.num,
                })
            }
        })
        this._lucky_rewards.dataProvider = rewardList;

    }

    public updateBtn() {
        let gashaConfig = this.getGashaponConfig();
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let tenConfig = GashaponEntryLO.get(gashaConfig.Ten)
        let oneCost: IEntityData = null
        let tenCost: IEntityData = null
        if (this._toggle_useMoney.isChecked) {
            oneCost = config.moneyCosts.entites.get(0)
            tenCost = tenConfig.moneyCosts.entites.get(0)
        } else {
            oneCost = config.itemCosts.entites.get(0)
            tenCost = tenConfig.itemCosts.entites.get(0)
        }

        this._btn_1.cost = {
            type: oneCost.type,
            code: oneCost.code,
            num: oneCost.num
        }
        this._btn_10.cost = {
            type: tenCost.type,
            code: tenCost.code,
            num: tenCost.num
        }
    }

    public getGashaponConfig(): { Once: number, Ten: number, Type: number } {
        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }
        return gashaConfig
    }


    private onClickHelp() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.SoulJadeDraw,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    // 魂匣礼包
    private onClickGift() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.SoulJadeTimeLimitGift);
    }

    public updateView() {
        let gashaConfig = this.getGashaponConfig();

        this._resourceBarComponent.setData({
            data: [
                [this._costInfo.type, this._costInfo.code, true],
                [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],

            ],
        });

        let info = GashaponModule.Ins.getInfoByType(this._curType)
        let config = GashaponEntryLO.get(gashaConfig.Once)
        // 更新幸运值
        this._luckyProgressBar.maxValue = config.luckyNeedNum;
        this._luckyProgressBar.curValue = info.dailyHTimes;

        this._todayNumLabel.string = i18n("今日剩余勾玉开启次数:") + Math.max((this.maxNum - info.freeTimes), 0).toString();
        if (this.maxNum - info.freeTimes <= 0) {
            this._toggle_useMoney.isChecked = false
            //this._todayNumLabel.node.color = cc.Color.RED;
        } else {
            //this._todayNumLabel.node.color = cc.Color.WHITE;
            this._toggle_useMoney.isChecked = true
        }

        // 更新顶部相关
        this._progressBar.maxValue = GashaponModule.Ins.getGashaponMaxTimes(this._curType);
        // this._progressBar.curValue = info.progress;
        this._gachaNumLabel.string = i18n("抽奖次数") + "\n" + info.progress

        let i = 1;
        let curRewardLevel = 0; // 已达成奖励的等级
        let levelsTargetValues = [0]; // 奖励等级对应的值，即抽卡次数
        GashaponTimesLO.store.foreach((key, value) => {
            if (value.type == info.type) {
                levelsTargetValues.push(value.times);
                let box: GashaponSoulJadeRewardBoxComp = this[`reward_box_${i}`];

                let vo: GashaponSoulJadeRewardBoxCompVo = box.data ?? new GashaponSoulJadeRewardBoxCompVo();
                vo.cfg = value;

                vo.status = GashaponSoulJadeRewardBox.UnAchieve;
                if (info.progress >= vo.cfg.times) {
                    curRewardLevel++;
                    if (info.timesTargeted.indexOf(value.code) == -1) {
                        vo.status = GashaponSoulJadeRewardBox.Achieve;
                    } else {
                        vo.status = GashaponSoulJadeRewardBox.Geted;
                    }
                }
                box.data = vo;
                i++;
            }
        })
        // 更新进度条长度
        if (curRewardLevel >= this.m_reward_box_list.length)
            // 已获得最大奖励
            this._progressBar.curValue = this._progressBar.maxValue;
        else {
            let gapLen = (this._progressBar.maxValue - 10) / this.m_reward_box_list.length;// 进度条节点间隔长度， -10 因为UI中最终奖励并不在进度条的最末端
            let curLevelV = levelsTargetValues[curRewardLevel];
            let nextLevelV = levelsTargetValues[curRewardLevel + 1];
            let percent = (info.progress - curLevelV) / (nextLevelV - curLevelV);
            this._progressBar.curValue = (curRewardLevel + percent) * gapLen;
        }

        // 活动按钮激活状态
        this._btn_gift.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.SoulJadeTimeLimitGift);

        this.updateBtn();

    }


    toggleSkipCallBack() {
        let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();
        loaclData.push(this._toggle_skip.isChecked);
        UserCacheMgr.Ins.saveData('GashponToggleText', loaclData)
    }


    gashaponOnceCallBack(args1, args2) {
        let a = args2[0]
        this._toggle_skip.isChecked = a
        this.MakeGashaponRequest1()
    }

    GashaponTenCallBack(args1, args2) {
        let a = args2[0]
        this._toggle_skip.isChecked = a
        this.MakeGashaponRequest10()
    }


    public MakeGashaponRequest1() {
        let gashaConfig = this.getGashaponConfig();

        let info = GashaponModule.Ins.getInfoByType(this._curType)

        let enought = false
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let tenConfig = GashaponEntryLO.get(gashaConfig.Ten)
        let oneCost: IEntityData = null
        let tenCost: IEntityData = null
        let cost: CostList = null
        if (this._toggle_useMoney.isChecked) {
            if (this.maxNum - info.freeTimes <= 0) {
                PopMgr.Ins.show(i18n("今日剩余勾玉抽取次数不足"))
                return;
            }
            oneCost = config.moneyCosts.entites.get(0)
            tenCost = tenConfig.moneyCosts.entites.get(0)
            cost = config.moneyCosts
        } else {
            oneCost = config.itemCosts.entites.get(0)
            tenCost = tenConfig.itemCosts.entites.get(0)
            cost = config.itemCosts
        }

        //道具足够
        if (cost && cost.checkEnough(false)) enought = true

        if (!enought) {
            let costData = cost.entites.get(0);
            let loader = EntityDataLoader.Ins.getDataLoader({ code: costData.code, type: costData.type, num: costData.num })
            if (loader) {
                loader.showGetWay();
            }
            return
        }

        if ( this._toggle_skip.isChecked ) {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Once;
            c2s.isCostItem = !this._toggle_useMoney.isChecked;
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked, oneCost, tenCost])
    
            AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
        }else {
            this._giftSpine.node.active = true;
            this._giftShow.node.active = false;
            this._giftSpine.play("ui_hdxwj_1_01", false, true);
            this._giftSpine.setCompleteListener(() => {
                this._giftSpine.setCompleteListener(null);
                this._giftSpine.node.active = false;
                this._giftShow.node.active = true;

                let c2s = new MakeGashapon_Gashapon_C2S();
                c2s.entryCode = gashaConfig.Once;
                c2s.isCostItem = !this._toggle_useMoney.isChecked;
                GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
                GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked, oneCost, tenCost])
    
                AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
            });
        }
    }

    public MakeGashaponRequest10() {
        let gashaConfig = this.getGashaponConfig();

        let info = GashaponModule.Ins.getInfoByType(this._curType)

        let enought = false
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let tenConfig = GashaponEntryLO.get(gashaConfig.Ten)
        let oneCost: IEntityData = null
        let tenCost: IEntityData = null
        let cost: CostList = null
        if (this._toggle_useMoney.isChecked) {
            if (this.maxNum - info.freeTimes < 10) {
                PopMgr.Ins.show(i18n("今日剩余勾玉抽取次数不足"))
                return;
            }
            oneCost = config.moneyCosts.entites.get(0)
            tenCost = tenConfig.moneyCosts.entites.get(0)
            cost = tenConfig.moneyCosts
        } else {
            oneCost = config.itemCosts.entites.get(0)
            tenCost = tenConfig.itemCosts.entites.get(0)
            cost = tenConfig.itemCosts
        }

        //道具足够
        if (cost && cost.checkEnough(false)) enought = true

        if (!enought) {
            let costData = cost.entites.get(0);
            let loader = EntityDataLoader.Ins.getDataLoader({ code: costData.code, type: costData.type, num: costData.num })
            if (loader) {
                loader.showGetWay();
            }
            return
        }

        if ( this._toggle_skip.isChecked ) {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Ten;
            c2s.isCostItem = !this._toggle_useMoney.isChecked;
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked, oneCost, tenCost])
    
            AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
        }else {
            this._giftSpine.node.active = true;
            this._giftShow.node.active = false;
            this._giftSpine.play("ui_hdxwj_1_01", false, true);
            this._giftSpine.setCompleteListener(() => {
                this._giftSpine.setCompleteListener(null);
                this._giftSpine.node.active = false;
                this._giftShow.node.active = true;
    
                let c2s = new MakeGashapon_Gashapon_C2S();
                c2s.entryCode = gashaConfig.Ten;
                c2s.isCostItem = !this._toggle_useMoney.isChecked;
                GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
                GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked, oneCost, tenCost])
        
                AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
            });
        }
    }


    /**点中次数奖励 */
    private _onTouchRewardBoxHandler(e: cc.Event.EventTouch) {
        let cutTarget = e.currentTarget;
        if (!cutTarget) {
            return;
        }
        let item = cutTarget.getComponent(GashaponSoulJadeRewardBoxComp);
        if (!item) {
            return;
        }
        let vo: GashaponSoulJadeRewardBoxCompVo = item.data;
        if (vo.status == GashaponSoulJadeRewardBox.Achieve) {
            // 领取奖励
            GashaponProxy.Ins.GetTimesRewardsRequest({ type: this._curType, code: vo.cfg.code }, [])
        } else {
            // 预览奖励
        }
    }



}