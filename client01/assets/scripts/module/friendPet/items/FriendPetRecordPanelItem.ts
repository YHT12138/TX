/*
 * @Author: yg
 * @Date: 2022/08/09
 * @Description: 仆从记录页面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { PetReocrd_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetRecordType_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetModule } from "../FriendPetModule";
import { RecordWatchIdentity } from "../types/FriendPetEnum";
import { FriendPetUtil } from "../utils/FriendPetUtil";
import { FriendPetChallengePanel, IFriendPetChallengePanelData } from "../views/FriendPetChallengePanel";
import { FriendPetRebalPanel } from "../views/FriendPetRebalPanel";

const { ccclass, property } = cc._decorator;

export interface IFriendPetRecordPanelItemData {
    recordInfo: PetReocrd_FriendPet_S2C;
}

@ccclass
export class FriendPetRecordPanelItem extends BaseComponent implements IListItem {
    @property(cc.RichText)
    public recordTxt: cc.RichText = undefined;


    public index: number;
    private _data: IFriendPetRecordPanelItemData;

    public get data(): IFriendPetRecordPanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetRecordPanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetRecordPanelItemData): void {
        if (!data) return;
        this._data = data;

        let info = data.recordInfo;
        let identity = FriendPetUtil.getRecordIdentity(info);
        let isInteract = info.type == FriendPetRecordType_Friend_Enum.Interact;
        let tips = FriendPetUtil.getRecordTxt(info.type, isInteract ? info.id : (info?.result ?? EBattleResult_Battle_Enum.EBattleResultWin), identity);
        let clickTxt = FriendPetUtil.getRecordClickTxt(info);
        let timeTxt = FriendPetUtil.addColor(`[${TimerManager.Ins.getFormatBySecond5(info.dt).split(' ')[1]}]`, '604c3f');
        this.recordTxt.string = FriendPetUtil.decorateTips(tips, 0, info.pet?.name, info.master?.name, info.other?.name, '358b76', '604c3f', undefined, undefined, clickTxt, '37702a', '_onClick') + timeTxt;
    }

    private _onClick(event: cc.Event, params: string): void {
        if (this.data.recordInfo.result != EBattleResult_Battle_Enum.EBattleResultWin) return;
        if (FriendPetUtil.getRecordIdentity(this.data.recordInfo) != RecordWatchIdentity.Master) return;

        let playerId: number;
        switch (this.data?.recordInfo?.type) {
            case FriendPetRecordType_Friend_Enum.AskHelp:
                playerId = this.data.recordInfo.other.playerId;
                break;
            case FriendPetRecordType_Friend_Enum.Rebel:
            case FriendPetRecordType_Friend_Enum.CatchPet1:
            case FriendPetRecordType_Friend_Enum.CatchPet2:
                playerId = this.data.recordInfo.pet.playerId;
                break;
        }
        if (playerId) {
            if (FriendPetModule.Ins.master?.baseInfo?.playerId == playerId) {
                UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
            } else {
                let param: IFriendPetChallengePanelData = {
                    playerId: playerId
                }
                UIMgr.Ins.open(FriendPetChallengePanel, UILayerType.View, param);
            }
        }
    }
}