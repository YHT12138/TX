/*
 * @Author: yg
 * @Date: 2022/08/05
 * @Description: 仆从求救界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendModule } from "../../friend/FriendModule";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerModule } from "../../player/PlayerModule";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetAskHelpPanelItem, IFriendPetAskHelpPanelItemData } from "../items/FriendPetAskHelpPanelItem";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";

export interface IFriendPetAskHelpPanelData {

}

export enum FriendPetAskHelpSubViewType {
    /**好友 */
    Friend,
    /**蝶屋 */
    Guild,
}

@RefClass
export class FriendPetAskHelpPanel extends BasePanel {
    private _tabbar: TabBarComponent;
    private _list: ScrollerListComponent<IFriendPetAskHelpPanelItemData>;
    private _askHelpTime: cc.Label;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetAskHelpPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabbar.onItemSelectCallback = this._openSubView.bind(this);
        this._list = this.ResBase.getComponent("content", ScrollerListComponent);
        this._list.setItemComponent(FriendPetAskHelpPanelItem);
        this._askHelpTime = this.ResBase.getComponent("askHelpTime", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    public updateView(arg?: IFriendPetAskHelpPanelData): void {
        super.updateView(arg);

        if (this._checkClose()) return;

        this._initTabbar();
        this._tabbar.setIndex(FriendPetAskHelpSubViewType.Friend);
        this._updateTimesInfo();
    }

    private _initTabbar(): void {
        let listDatas: ITabBarItemData[] = [
            {
                icon: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
                iconSelect: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
                index: FriendPetAskHelpSubViewType.Friend,
                text: "我\n的\n好\n友",
            },
            {
                icon: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
                iconSelect: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
                index: FriendPetAskHelpSubViewType.Guild,
                text: "我\n的\n联\n盟",
            },
        ];
        this._tabbar.setData(listDatas);
    }

    private _updateTimesInfo(): void {
        this._askHelpTime.string = `${FriendPetModule.Ins.curAskHelpTimes}/${FriendPetModule.Ins.maxAskHelpTimes}`;
    }

    private _openSubView(index: number, data?: ITabBarItemData): void {
        switch (index) {
            case FriendPetAskHelpSubViewType.Friend:
                this._updateFriendInfo();
                break;
            case FriendPetAskHelpSubViewType.Guild:
                this._updateGuildInfo();
                break;
        }
    }

    private _updateFriendInfo(): void {
        let listData = new List<IFriendPetAskHelpPanelItemData>();
        FriendModule.Ins.friendList?.forEach((friend) => {
            if (this._checkVaild(friend.baseInfo.playerId)) {
                listData.push({
                    playerInfo: friend.baseInfo,
                    online: friend.baseInfo.offlineTime ?? 0,
                    fightCap: friend.baseInfo.fightCap,
                    hangup: friend.baseInfo.riskLayer
                })
            }
        })
        listData.SortBy(SortType.Lower, 'online')
            .ThenSortBy(SortType.Lower, 'fightCap')
            .ThenSortBy(SortType.Lower, 'hangup');
        this._list.dataProvider = listData.getArray();
    }

    private _updateGuildInfo(): void {
        let listData = new List<IFriendPetAskHelpPanelItemData>();
        GuildModule.Ins.memberList?.forEach((member) => {
            if (this._checkVaild(member.baseInfo.playerId)) {
                listData.push({
                    playerInfo: member.baseInfo,
                    online: member.baseInfo.offlineTime ?? 0,
                    fightCap: member.baseInfo.fightCap,
                    hangup: member.baseInfo.riskLayer
                })
            }
        })
        listData.SortBy(SortType.Lower, 'online')
            .ThenSortBy(SortType.Lower, 'fightCap')
            .ThenSortBy(SortType.Lower, 'hangup');
        this._list.dataProvider = listData.getArray();
    }

    private _checkVaild(playerId: number): boolean {
        if (playerId == PlayerModule.Ins.playerInfo.playerId) return false;
        if (playerId == FriendPetModule.Ins.master.baseInfo.playerId) return false;
        if (!FriendPetModule.Ins.canAskHelp(playerId)) return false;
        return true;
    }

    private _checkClose(): boolean {
        if (FriendPetModule.Ins.identity != FriendPetIdentity_Friend_Enum.Pet) {
            this.close();
            return true;
        }
        return false;
    }
}