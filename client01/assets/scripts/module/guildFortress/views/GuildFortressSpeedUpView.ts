/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战加速行军界面
 */

import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";

@RefClass
export class GuildFortressSpeedUpView extends BasePanel {
    private _timeTxt: GuildFortressCountDownComp;
    private _speedUpBtn: ColorCostBtnComponent;
    private _cb_tips: cc.Toggle;
    private _tips: GameLabel;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressSpeedUpView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GuildFortressCountDownComp);
        this._speedUpBtn = this.ResBase.getComponent("speedUpBtn", ColorCostBtnComponent);
        this._cb_tips = this.ResBase.getComponent("cb_tips", cc.Toggle);
        this._tips = this.ResBase.getComponent("tips", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();
        this._speedUpBtn.addListener(BtnEventType.OnTouchTap, this._onSpeedUpBtnClick, this);

        this._cb_tips.node.on('toggle', this._onToggle, this);
        
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.MoveInfoUpdate, this._onMoveInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.SpeedUpCdEnd, this._onMoveInfoUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._speedUpBtn.removeListener(BtnEventType.OnTouchTap, this._onSpeedUpBtnClick, this);

        this._cb_tips.node.off('toggle', this._onToggle, this);
        
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.MoveInfoUpdate, this._onMoveInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.SpeedUpCdEnd, this._onMoveInfoUpdate, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._updateTipsInfo();
        this._updateMoveTimeInfo();
        this._updateCostInfo();
        this._updateToggle();
    }

    private _updateTipsInfo(): void {
        this._tips.string = `加速行军使行军时间减少${GuildFortressModule.Ins.speedUpTimeReduce}%`;
    }

    private _updateMoveTimeInfo():  void {
        let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        let leftTime = GuildFortressBattleMgr.Ins.getSurplusMoveTime(myInfo.playerId);
        this._timeTxt.startCountDown(leftTime);
    }

    private _updateCostInfo(): void {
        let costs = GuildFortressModule.Ins.speedUpCost;
        this._speedUpBtn.cost = {
            type: costs[0][0],
            code: costs[0][1],
            num: costs[0][2]
        }

        let myMoveInfo = GuildFortressBattleMgr.Ins.myMoveInfo;
        let cdLeftTime = GuildFortressUtil.getSurplusTime(myMoveInfo.speedUpCdEndDt);
        if (cdLeftTime > 0) {
            this._speedUpBtn.string = '冷却中...';
            this._speedUpBtn.color = BTN_COLOR.GRAY;
        } else {
            this._speedUpBtn.string = '立即加速';
            this._speedUpBtn.color = BTN_COLOR.YELLOW;
        }
    }

    private _updateToggle(): void {
        let info = UserCacheMgr.Ins.getTodayData(GuildFortressBattleMgr.Ins.SpeedUpCheckSource) as { isSkip: boolean };
        this._cb_tips.isChecked = !!(info && info.isSkip);
    }

    private _onMoveInfoUpdate(): void {
        this._updateMoveTimeInfo();
        this._updateCostInfo();
    }

    private _onSpeedUpBtnClick(): void {
        if (GuildFortressBattleMgr.Ins.checkCanSpeedUp(true)) {
            if (EntityDataLoader.Ins.checkEnough(GuildFortressModule.Ins.speedUpCost, true)) {
                GuildFortressProxy.Ins.MoveSpeedUpRequest();
                this.close();
            }
        }
    }

    private _onToggle(): void {
        let checked = this._cb_tips.isChecked;
        UserCacheMgr.Ins.saveTodayData(GuildFortressBattleMgr.Ins.SpeedUpCheckSource, { isSkip: checked });
    }
}