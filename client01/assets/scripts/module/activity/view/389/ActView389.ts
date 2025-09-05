/*
 * @Author: ym
 * @Date: 2024/08/02
 * @Description: 阵容推荐活动
 */

import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { HeroModule } from "../../../hero/HeroModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActView389RewardLists } from "./ActView389RewardLists";

const BG_NORMAL_LINEUP_PATH: string = 'activity/ui/389/bg/bg_lineup_normal'
const BG_ADVANCED_LINEUP_PATH: string = 'activity/ui/389/bg/bg_lineup_advanced'

export enum ActView389StateType {
    Normal = 1,     // 与后端字段值同步
    Advanced = 2,
}

// 判断是否有未领取的奖励
export function isHasUnReceiveReward(config, data, state: ActView389StateType) {
    // let config = this.info.config;
    // let data = this.data;
    if (!config) {
        return false;
    }
    let taskIDList: number[] = [];
    config[1].forEach(list => {
        if (list[0] == state) {
            list[2].forEach(taskID => {
                taskIDList.push(taskID);
            });
        }
    });
    for (let i = 0; i < config[0].length; i++) {
        if (taskIDList.includes(config[0][i][0]) && HeroModule.Ins.containsHeroInHistroy(config[0][i][1])) {
            // 任务目标已达成
            if (data && data.targeted && data.targeted.includes(config[0][i][0])) {
                continue;
            } else {
                // this._redPoint.active = true;
                return true;
            }
        }
    }
    return false;
}

const selectedColor = cc.color().fromHEX("#fef67f");
const notSelectedColor = cc.color().fromHEX("#f1f1f1");

@RefClass
export class ActView389 extends ActivityBasePanel {
    private _curState: ActView389StateType = ActView389StateType.Normal;
    private _bannerImg: GameSprite;

    private _closeBtn: CommonButtonComponent;
    private _growthBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _normalLineupBtn: CommonButtonComponent;
    private _advancedLineupBtn: CommonButtonComponent;
    private _remainingTime: GameLabel;

    private _redPoint: cc.Node;

    public constructor () {
        super();
        this.skinName = "activity/prefabs/views/389/ActView389";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._growthBtn = this.ResBase.getComponent("growthBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._normalLineupBtn = this.ResBase.getComponent("normalLineupBtn", CommonButtonComponent);
        this._advancedLineupBtn = this.ResBase.getComponent("advancedLineupBtn", CommonButtonComponent);
        this._remainingTime = this.ResBase.getComponent("remainingTime", GameLabel);
        this._redPoint = this.ResBase.getNode("redPoint");
        this._redPoint.active = false;
    }

    public addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._growthBtn.addListener(BtnEventType.OnTouchTap, this._onGrowthBtnTap, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEnd, this);
        this._normalLineupBtn.addListener(BtnEventType.OnTouchTap, this._onNormalBtnTap, this);
        this._advancedLineupBtn.addListener(BtnEventType.OnTouchTap, this._onAdvancedBtnTap, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._growthBtn.removeListener(BtnEventType.OnTouchTap, this._onGrowthBtnTap, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEnd, this)
        this._normalLineupBtn.removeListener(BtnEventType.OnTouchTap, this._onNormalBtnTap, this);
        this._advancedLineupBtn.removeListener(BtnEventType.OnTouchTap, this._onAdvancedBtnTap, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._normalLineupBtn.node.getChildByName("selectedSprite").active = false;
        this._normalLineupBtn.label.node.color = notSelectedColor;
        this._advancedLineupBtn.node.getChildByName("selectedSprite").active = false;
        this._advancedLineupBtn.label.node.color = notSelectedColor;
        this._updateTimer();
        this._updateRedpoint();
        switch (this._curState) {
            case ActView389StateType.Normal:
                this._bannerImg.source = BG_NORMAL_LINEUP_PATH;
                this._normalLineupBtn.node.getChildByName("selectedSprite").active = true;
                this._normalLineupBtn.label.node.color = selectedColor;
                break;
            case ActView389StateType.Advanced:
                this._bannerImg.source = BG_ADVANCED_LINEUP_PATH;
                this._advancedLineupBtn.node.getChildByName("selectedSprite").active = true;
                this._advancedLineupBtn.label.node.color = selectedColor;
                break;
        }
    }

    private _onGrowthBtnTap() {
        UIMgr.Ins.open(ActView389RewardLists, UILayerType.View, { code: this.code, curState: this._curState });
    }

    private _onNormalBtnTap() {
        this._curState = ActView389StateType.Normal;
        this.updateView();
    }

    private _onAdvancedBtnTap() {
        this._curState = ActView389StateType.Advanced;
        this.updateView();
    }

    private _onHelpBtnTouchEnd() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.CollectHeroNew,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _updateRedpoint() {
        this._redPoint.active = false;
        let config = this.info.config;
        let data = this.data;
        if (isHasUnReceiveReward(config, data, this._curState)) {
            this._redPoint.active = true;
        }
    }

    private _updateTimer() {
        let curTime = TimerManager.Ins.getServerTime();
        let gap = this.info.endDt - curTime;
        let time = TimerManager.Ins.getFormatBySecond2(gap);
        this._remainingTime.string = i18n(`剩余时间：${time}`);
    }
}