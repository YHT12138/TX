/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从抓捕界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetPublicPlayerMasterR_PlayerInfo_S2C, GetPublicPlayerMastersR_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetChallengePanel, IFriendPetChallengePanelData } from "../views/FriendPetChallengePanel";
import { FriendPetRebalPanel } from "../views/FriendPetRebalPanel";

const { ccclass, property } = cc._decorator;

export interface IFriendPetArrestPanelItemData {
    playerInfo: BaseInfo_GameDef_S2C;
    masterInfo?: BaseInfo_GameDef_S2C;
    petNum: number;
    identity: FriendPetIdentity_Friend_Enum;
    // 下列字段是为了排序
    online: number;
    fightCap: number;
    hangup: number;
}

@ccclass
export class FriendPetArrestPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(GameSprite)
    public playerIdentityImg: GameSprite = undefined;
    @property(CommonButtonComponent)
    public arrestBtn: CommonButtonComponent = undefined;
    @property(cc.Label)
    public playerFightCap: cc.Label = undefined;
    @property(cc.Label)
    public playerOnline: cc.Label = undefined;
    @property(cc.Label)
    public playerHangup: cc.Label = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public playerIdentityTips: cc.Label = undefined;

    private playerHead: PlayerHeadDataComponent;

    public index: number;
    private _data: IFriendPetArrestPanelItemData;

    public get data(): IFriendPetArrestPanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetArrestPanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetArrestPanelItemData): void {
        if (!data) return;
        this._data = data;

        if (!this.playerHead) {
            this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
        }

        let playerInfo = data.playerInfo;
        this.playerHead.data = { baseInfo: playerInfo };
        this.playerName.string = playerInfo.name;
        let leaveTime = playerInfo.offlineTime || 0;
        let passTime = TimerManager.Ins.getServerTime() - leaveTime;
        if (passTime > 0 && leaveTime != 0 && playerInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
            this.playerOnline.string = TimerManager.Ins.getFormatBySecond2(passTime);
            // 离线时间不显示
            // this.playerOnline.string = '';
        } else {
            this.playerOnline.string = i18n`在线`;
        }
        this.playerFightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(playerInfo.fightCap);
        this.playerHangup.string = i18n`关卡:${playerInfo.riskLayer}`;

        let identitySource = 'mengchong_img_bqzys';
        let identityTips = '';
        if (data.identity == FriendPetIdentity_Friend_Enum.Pet) {
            identitySource = 'mengchong_img_bqmc';
            identityTips = i18n`主人:${data.masterInfo?.name ?? ''}`;
        } else if (data.identity == FriendPetIdentity_Friend_Enum.Master) {
            identitySource = 'mengchong_img_bqzr';
            identityTips = i18n`仆从数:${data.petNum}`;
        }
        this.playerIdentityImg.source = `friendPet/ui/auto/${identitySource}`;
        this.playerIdentityTips.string = identityTips;
    }

    public onEnable(): void {
        this.arrestBtn.addListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this);
        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMastersRResponse, this._onGetPublicPlayerMastersRResponse, this);
    }

    public onDisable(): void {
        this.arrestBtn.removeListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this);
        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMastersRResponse, this._onGetPublicPlayerMastersRResponse, this);
    }

    private _onArrestBtnClick(): void {
        let playerId = this.data.playerInfo.playerId;
        if (FriendPetModule.Ins.master?.baseInfo?.playerId == playerId) {
            UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
        } else {
            let param: IFriendPetChallengePanelData = {
                playerId: playerId
            }
            UIMgr.Ins.open(FriendPetChallengePanel, UILayerType.View, param);
        }
    }

    // 这个还是保留吧，当挑战界面拉数据也可以更新这里
    private _onGetPublicPlayerMasterInfoR(source: PlayerModule, args: any[]): void {
        let info: GetPublicPlayerMasterR_PlayerInfo_S2C = args[0];
        let playerId = args[1];
        if (playerId == this.data.playerInfo?.playerId) {
            this._data.identity = info.identity;
            if (info.identity == FriendPetIdentity_Friend_Enum.Pet) {
                this._data.masterInfo = info.publicPlayer.baseInfo;
            } else {
                this._data.playerInfo = info.publicPlayer.baseInfo;
            }
            this.setData(this._data);
        }
    }

    private _onGetPublicPlayerMastersRResponse(source: PlayerModule, args: any[]): void {
        let infos = (args[0] as GetPublicPlayerMastersR_PlayerInfo_S2C).masterInfos;
        for (let i = 0; i < infos.length; ++i) {
            let info = infos.get(i);
            if (info.playerId == this.data.playerInfo?.playerId) {
                this._data.identity = info.identity;
                if (info.identity == FriendPetIdentity_Friend_Enum.Pet) {
                    this._data.masterInfo = info.publicPlayer.baseInfo;
                } else {
                    this._data.playerInfo = info.publicPlayer.baseInfo;
                }
                this.setData(this._data);
                break;
            }
        }
    }
}