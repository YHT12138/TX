/*
 * @Author: yg
 * @Date: 2022/08/08
 * @Description: 仆从获取工作奖励界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { FriendPetWorkEndLO } from "../../../config/FriendPetWorkEndLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { WorkInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum, FriendPetWorkEndReason_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonEffectUtils } from "../../common/utils/CommonEffectUtils";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";
import { FriendPetUtil } from "../utils/FriendPetUtil";

export interface IFriendPetGetWorkRewardPanelData {
    workInfo: WorkInfo_FriendPet_S2C;
}

@RefClass
export class FriendPetGetWorkRewardPanel extends BasePanel {
    private _petGroup: cc.Node;
    private _petHead: PlayerHeadDataComponent;
    private _petName: cc.Label;
    private _workTime: cc.Label;
    private _workTips: cc.RichText;
    private _rewardList: ListView;
    private _getRewardBtn: CommonButtonComponent;
    private _topEffect: GameSpine;
    private _topEffect2: GameSpine;

    private _curWorkInfo: WorkInfo_FriendPet_S2C;

    private _forceCloseTimer: number;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetGetWorkRewardPanel";
        this.isClickMaskerToClose = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._petGroup = this.ResBase.getNode("petGroup");
        this._petHead = this.ResBase.getComponent("petHead", PlayerHeadDataComponent);
        this._petName = this.ResBase.getComponent("petName", cc.Label);
        this._workTime = this.ResBase.getComponent("workTime", cc.Label);
        this._workTips = this.ResBase.getComponent("workTips", cc.RichText);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._getRewardBtn = this.ResBase.getComponent("getRewardBtn", CommonButtonComponent);
        this._topEffect = this.ResBase.getComponent("topEffect", GameSpine);
        this._topEffect2 = this.ResBase.getComponent("topEffect2", GameSpine);
    }

    protected addEvents(): void {
        super.addEvents();
        this._getRewardBtn.addListener(BtnEventType.OnTouchTap, this._onGetRewardBtnClick, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.EndWorkListUpdate, this._showNextReward, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._getRewardBtn.removeListener(BtnEventType.OnTouchTap, this._onGetRewardBtnClick, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.EndWorkListUpdate, this._showNextReward, this);
    }

    public updateView(arg?: IFriendPetGetWorkRewardPanelData): void {
        super.updateView(arg);
        if (!arg?.workInfo) return;
        this._curWorkInfo = arg.workInfo;
        this._updateWorkInfo();
    }

    private _updateWorkInfo(): void {
        let identity = this._curWorkInfo?.identity ?? FriendPetIdentity_Friend_Enum.Pet;

        let showPetInfo = identity == FriendPetIdentity_Friend_Enum.Master;
        this._petGroup.active = showPetInfo;
        if (showPetInfo) {
            this._petHead.data = { baseInfo: this._curWorkInfo.baseInfo };
            this._petName.string = this._curWorkInfo.baseInfo.name;
        }

        let workTime = Math.min(this._curWorkInfo.endDt - this._curWorkInfo.startDt, FriendPetModule.Ins.workTime);
        this._workTime.string = TimerManager.Ins.getFormatBySecond1(workTime);

        let endType = this._curWorkInfo?.reason ?? FriendPetWorkEndReason_Friend_Enum.WorkEnd;
        let cfg = FriendPetWorkEndLO.get(endType);
        let isMaster = identity == FriendPetIdentity_Friend_Enum.Master;
        let tips = isMaster ? cfg.desc1 : cfg.desc2;
        let petName = isMaster ? this._curWorkInfo.baseInfo.name : '';
        let masterName = isMaster ? '' : this._curWorkInfo.baseInfo.name;
        this._workTips.string = FriendPetUtil.decorateTips(tips, 0, petName, masterName, '', '83d5a2', 'f9cb7b', '6c2322', 3);

        let rewardListData: IEntityData[] = [];
        this._curWorkInfo.rewards?.forEach((reward) => {
            rewardListData.push({ type: reward.type, code: reward.code, num: reward.num });
        })
        this._rewardList.dataProvider = rewardListData;


        if (this._topEffect.isLoaded) {
            CommonEffectUtils.setDagongwanchengShowBone(this._topEffect, "FriendPetGetWorkRewardPanel");
            this._topEffect.play('ui_dagongwancheng_01', false, true);
        } else {
            this._topEffect.setLoadCompletedHandle(() => {
                this._topEffect.setLoadCompletedHandle(null);
                CommonEffectUtils.setDagongwanchengShowBone(this._topEffect, "FriendPetGetWorkRewardPanel");
                this._topEffect.play('ui_dagongwancheng_01', false, true);
            });
        }
        this._topEffect2.play('ui_dagongwancheng_02', true, true);
    }

    private _showNextReward(): void {
        this._clearTimer();
        if (!this._curWorkInfo) {
            this._curWorkInfo = FriendPetModule.Ins.endWorkList.get(0);
            if (!this._curWorkInfo) {
                this.close();
            } else {
                this._updateWorkInfo();
            }
        }
    }

    private _onGetRewardBtnClick(): void {
        if (this._curWorkInfo?.uuid) {
            FriendPetProxy.Ins.GetWorkRewardsRequest({ uuids: new List<string>(this._curWorkInfo.uuid) }, []);
            this._curWorkInfo = undefined;
            this._clearTimer();
            this._forceCloseTimer = TimeMgr.Ins.callLater(3, () => this.close());
        }
    }

    private _clearTimer(): void {
        if (this._forceCloseTimer) {
            TimeMgr.Ins.remove(this._forceCloseTimer);
            this._forceCloseTimer = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearTimer();
    }
}