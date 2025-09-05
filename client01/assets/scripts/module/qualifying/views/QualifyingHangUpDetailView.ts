/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛挂机奖励详情界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { QualifyingLevelLO } from "../../../config/QualifyingLevelLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { QualifyingProxy } from "../../../proxy/proxy/QualifyingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { IQualifyingHangUpDetailViewItemData, QualifyingHangUpDetailViewItem } from "../items/QualifyingHangUpDetailViewItem";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingUtils } from "../utils/QualifyingUtils";

export interface IQualifyingHangUpDetailViewData {

}

@RefClass
export class QualifyingHangUpDetailView extends BasePanel {
    private _rewardRatioList: ListView;
    private _rewardList: ListView;
    private _hangUpTime: cc.Label;
    private _getBtn: CommonButtonComponent;
    private _closeBtn: GameButton;

    private _rewardTimer: number;

    private _lastStep: number;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingHangUpDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardRatioList = this.ResBase.getComponent("rewardRatioList", ListView);
        this._rewardRatioList.setItemComponent(QualifyingHangUpDetailViewItem);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        this._hangUpTime = this.ResBase.getComponent("hangUpTime", cc.Label);
        this._getBtn = this.ResBase.getComponent("getBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        this._getBtn.addListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._getBtn.removeListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IQualifyingHangUpDetailViewData): void {
        super.updateView(arg);
        this._updateRewardRationList();
        this._updateRewardTime();
    }

    private _updateRewardRationList(): void {
        let listData: IQualifyingHangUpDetailViewItemData[] = [];
        let cfg = this._getQualifyingLevelCfg();
        let rewardRate = 60 * 60 / cfg.hangUpCd;
        cfg.hangUpRewards.entites.forEach((loader, index) => {
            listData.push({
                icon: loader.icon,
                tips: `${loader.num * rewardRate}/小时`
            })
        })
        this._rewardRatioList.dataProvider = listData;
    }

    private _updateRewardList(): void {
        let cfg = this._getQualifyingLevelCfg();
        let hangUpTime = this._getHangUpTime();
        let curStep = Math.floor(hangUpTime / cfg.hangUpCd);
        if (this._lastStep != curStep) {
            let listData: IEntityData[] = [];
            cfg.hangUpRewards.entites.forEach((loader, index) => {
                listData.push({
                    type: loader.type,
                    code: loader.code,
                    num: loader.num * curStep
                })
            })
            this._rewardList.dataProvider = listData;
            this._lastStep = curStep;
        }
    }

    private _updateRewardTime(): void {
        if (!this._rewardTimer) {
            this._rewardTimer = TimeMgr.Ins.callInterval(1, this._updateRewardTime.bind(this));
        }

        let hangUpTime = this._getHangUpTime();
        this._hangUpTime.string = TimerManager.Ins.getFormatBySecond1(hangUpTime);
        this._updateRewardList();
    }

    private _getQualifyingLevelCfg(): QualifyingLevelLO | undefined {
        let info = QualifyingModule.Ins.info;
        let level = info?.level ?? 1;
        return QualifyingUtils.getLevelCfg(level);
    }

    private _getHangUpTime(): number {
        let lHangUpTargetedDt = QualifyingModule.Ins.info?.lHangUpTargetedDt ?? Number.MAX_SAFE_INTEGER;
        let cfg = this._getQualifyingLevelCfg();
        let serverTime = TimerManager.Ins.getServerTime();
        let maxHangUpTime = cfg.hangUpMaxDuration;
        return Mathf.clamp(serverTime - lHangUpTargetedDt, 0, maxHangUpTime);
    }

    private _onGetBtnClick(): void {
        if (this._lastStep > 0) {
            QualifyingProxy.Ins.ReceiveHangUpRewardsRequest([]);
        } else {
            PopMgr.Ins.show(i18n('暂无奖励可领取'));
        }
    }

    private _clearRewardTimer(): void {
        if (this._rewardTimer) {
            TimeMgr.Ins.remove(this._rewardTimer);
            this._rewardTimer = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearRewardTimer();
        this._lastStep = undefined;
    }
}