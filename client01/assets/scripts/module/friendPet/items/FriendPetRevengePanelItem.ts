/*
 * @Author: yg
 * @Date: 2022/09/14
 * @Description: 仆从复仇界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { RevengeInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetChallengePanel, IFriendPetChallengePanelData } from "../views/FriendPetChallengePanel";
import { FriendPetRebalPanel } from "../views/FriendPetRebalPanel";

const { ccclass, property } = cc._decorator;

export interface IFriendPetRevengePanelItemData extends RevengeInfo_FriendPet_S2C {

}

@ccclass
export class FriendPetRevengePanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(CommonButtonComponent)
    public revengeBtn: CommonButtonComponent = undefined;
    @property(cc.Label)
    public playerFightCap: cc.Label = undefined;
    @property(cc.Label)
    public grabTime: cc.Label = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public grabPetName: cc.Label = undefined;
    @property(GameButton)
    public grabPetNameBtn: GameButton = undefined;

    private playerHead: PlayerHeadDataComponent;

    public index: number;
    private _data: IFriendPetRevengePanelItemData;

    public get data(): IFriendPetRevengePanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetRevengePanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetRevengePanelItemData): void {
        if (!data) return;
        this._data = data;

        if (!this.playerHead) {
            this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
        }

        let playerInfo = data.baseInfo;
        this.playerHead.data = { baseInfo: playerInfo };
        this.playerName.string = playerInfo.name;
        this.playerFightCap.string = i18n`战力:` + NumberFormatUtils.formatNumStyle1(playerInfo.fightCap);
        this.grabTime.string = i18n`${TimerManager.Ins.getFormatBySecond5(data.dt)} 强夺您的仆从`;
        this.grabPetName.string = data.pet.name;
    }

    public onEnable(): void {
        this.revengeBtn.addListener(BtnEventType.OnTouchTap, this._onRevengeBtnClick, this);
        this.grabPetNameBtn.addListener(BtnEventType.OnTouchTap, this._onPetNameClick, this);
    }

    public onDisable(): void {
        this.revengeBtn.removeListener(BtnEventType.OnTouchTap, this._onRevengeBtnClick, this);
        this.grabPetNameBtn.removeListener(BtnEventType.OnTouchTap, this._onPetNameClick, this);
    }

    private _onRevengeBtnClick(): void {
        let playerId = this.data.baseInfo.playerId;
        if (FriendPetModule.Ins.master?.baseInfo?.playerId == playerId) {
            UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
        } else {
            let param: IFriendPetChallengePanelData = {
                playerId: playerId
            }
            UIMgr.Ins.open(FriendPetChallengePanel, UILayerType.View, param);
        }
    }

    private _onPetNameClick(): void {
        let petId = this.data.pet.playerId ?? 0;
        if (petId) {
            JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: petId });
        }
    }
}