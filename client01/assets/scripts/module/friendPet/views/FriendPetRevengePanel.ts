/*
 * @Author: yg
 * @Date: 2022/09/14
 * @Description: 仆从复仇界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GetRevengeListR_FriendPet_S2C, RevengeInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { BattleVo } from "../../battle/vos/BattleVo";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetRevengePanelItem, IFriendPetRevengePanelItemData } from "../items/FriendPetRevengePanelItem";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";

export interface IFriendPetRevengePanelData {
    infos: List<RevengeInfo_FriendPet_S2C>;
}

@RefClass
export class FriendPetRevengePanel extends BasePanel {
    private _playerList: ScrollerListComponent<IFriendPetRevengePanelItemData>;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetRevengePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._playerList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._playerList.setItemComponent(FriendPetRevengePanelItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.GetRevengeListRResponse, this._onGetRevengeListRResponse, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onBattleViewClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.GetRevengeListRResponse, this._onGetRevengeListRResponse, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onBattleViewClose, this);
    }

    public updateView(arg?: IFriendPetRevengePanelData): void {
        super.updateView(arg);

        FriendPetModule.Ins.confirmPetGrabInfo();
        this._updateList(arg.infos);
    }

    private _updateList(infos: List<RevengeInfo_FriendPet_S2C>): void {
        if (infos) {
            infos.SortBy(SortType.Lower, 'dt');
            this._playerList.dataProvider = infos.getArray();
        } else {
            this._playerList.dataProvider = [];
        }
    }

    private _onGetRevengeListRResponse(target: FriendPetModule, args: any[]): void {
        let s2c: GetRevengeListR_FriendPet_S2C = args[0];
        this._updateList(s2c.revengeInfos);
    }

    private _onBattleViewClose(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeFriend) {
            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                FriendPetProxy.Ins.GetRevengeListRequest([]);
            }
        }
    }
}