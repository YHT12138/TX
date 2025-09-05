/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从求救界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetAskHelpPanel } from "../views/FriendPetAskHelpPanel";

const { ccclass, property } = cc._decorator;

export interface IFriendPetAskHelpPanelItemData {
    playerInfo: BaseInfo_GameDef_S2C;
    // 下列字段是为了排序
    online: number;
    fightCap: number;
    hangup: number;
}

@ccclass
export class FriendPetAskHelpPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    // @property(GameSprite)
    // public playerIdentityImg: GameSprite = undefined;
    @property(CommonButtonComponent)
    public askHelpBtn: CommonButtonComponent = undefined;
    @property(cc.Label)
    public playerFightCap: cc.Label = undefined;
    @property(cc.Label)
    public playerOnline: cc.Label = undefined;
    @property(cc.Label)
    public playerHangup: cc.Label = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    // @property(cc.Label)
    // public playerIdentityTips: cc.Label = undefined;

    private playerHead: PlayerHeadDataComponent;

    public index: number;
    private _data: IFriendPetAskHelpPanelItemData;

    public get data(): IFriendPetAskHelpPanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetAskHelpPanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetAskHelpPanelItemData): void {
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
            // this.playerOnline.string = TimerManager.Ins.getFormatBySecond2(passTime);
            // 离线时间不显示
            this.playerOnline.string = '';
        } else {
            this.playerOnline.string = i18n`在线`;
        }
        this.playerFightCap.string = i18n`战力:` + NumberFormatUtils.formatNumStyle1(playerInfo.fightCap);
        this.playerHangup.string = i18n`关卡:${playerInfo.riskLayer}`;
    }

    public onEnable(): void {
        this.askHelpBtn.addListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);
    }

    public onDisable(): void {
        this.askHelpBtn.removeListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);
    }

    private _onArrestBtnClick(): void {
        if (FriendPetModule.Ins.canAskHelp(this.data.playerInfo.playerId)) {
            FriendPetProxy.Ins.AskForHelpRequest({ playerId: this.data.playerInfo.playerId }, []);
            UIMgr.Ins.close(FriendPetAskHelpPanel);
        } else {
            PopMgr.Ins.show(i18n('今日已求救过该玩家'));
        }
    }
}