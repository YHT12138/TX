import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AgentMgr } from "../../../core/agent/AgentMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../../proxy/proto/TeamExpeditionProto";
import { FriendModule } from "../../friend/FriendModule";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerModule } from "../../player/PlayerModule";
import { TeamExpeditionModule } from "../TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../TeamExpeditionModuleEventType";
import { TeamCaptainInviteListItemCompData, TeamCaptainInviteListItemComp } from "./TeamCaptainInviteListItemComp";



export enum viewTypeinvite {
    friend = 1,
    union = 2
}


export interface Team_CaptainInviteViewData {
    viewType_invite: viewTypeinvite,
    teamType: TeamType_TeamExpedition_Enum
}

/**
 * 邀请入队界面 蝶屋邀请和好友邀请全部适用（）
 */
@RefClass
export class TeamCaptainInviteView extends BaseView {

    private _sl_root: ScrollerListComponent<TeamCaptainInviteListItemCompData>;

    private teamType: TeamType_TeamExpedition_Enum
    private viewType_invite: viewTypeinvite
    constructor() {
        super();
        this.skinName = 'TeamExpedition/prefabs/Team_Captain_InviteView'
    }

    public init(root: cc.Node) {
        super.init(root, false);
        this._sl_root = this.ResBase.getComponent("sl_root", ScrollerListComponent);
        this._sl_root.setItemComponent(TeamCaptainInviteListItemComp)


    }

    public initRunData(arg1: Team_CaptainInviteViewData) {
        this.teamType = arg1.teamType
        this.viewType_invite = arg1.viewType_invite
        let datalist: TeamCaptainInviteListItemCompData[] = []

        if (this.viewType_invite == viewTypeinvite.friend) {
            let list = TeamExpeditionModule.Ins.getFriendList(this.teamType)
            if (list) {
                this._useList(list)
            }
            else {
                this._sl_root.dataProvider = []
            }
        }
        else {
            let list = TeamExpeditionModule.Ins.getGuildList(this.teamType)
            if (list) {
                this._useList(list)
            }
            else {
                this._sl_root.dataProvider = []
            }
        }

    }


    private _getInfoList(list: List<number>): BaseInfo_GameDef_S2C[] {
        let baseList: BaseInfo_GameDef_S2C[] = []

        if (this.viewType_invite == viewTypeinvite.friend) {
            let list_use = FriendModule.Ins.friendList
            list.forEach((value) => {
                let id = value
                for (let i = 0; i < list_use.length; i++) {
                    let one = list_use.get(i);
                    if (one.baseInfo.playerId == id) {
                        baseList.push(one.baseInfo)
                        return
                    }
                }
            })
        }
        else {
            let list_use = GuildModule.Ins.memberList;
            list.forEach((value) => {
                let id = value
                for (let i = 0; i < list_use.length; i++) {
                    let one = list_use.get(i);
                    if (one.baseInfo.playerId == id) {
                        baseList.push(one.baseInfo)
                        return
                    }
                }

            })
        }
        return baseList
    }


    protected addEvents() {
        super.addEvents();
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UpdateFriendList, this._updateList, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UpdateGuildList, this._updateGuildList, this)


    }

    protected removeEvents() {
        super.removeEvents();
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UpdateFriendList, this._updateList, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UpdateGuildList, this._updateGuildList, this)

    }


    private _updateGuildList(arg1, args) {
        if (args && args[0]) {
            let type = args[0]
            if (type == this.teamType) {
                if (this.viewType_invite == viewTypeinvite.union) {
                    let list = TeamExpeditionModule.Ins.getGuildList(this.teamType)
                    if (list) {
                        this._useList(list)
                    }
                }
            }
        }
    }


    private _useList(list: List<number>) {
        let datalist: TeamCaptainInviteListItemCompData[] = []
        let aList = this._getInfoList(list);
        aList.forEach((value) => {
            let a: TeamCaptainInviteListItemCompData = {
                playerInfo: value,
                teamType: this.teamType
            }
            datalist.push(a)
        })

        //时间排序

        if (datalist.length > 1) {
            datalist.sort((a: TeamCaptainInviteListItemCompData, b: TeamCaptainInviteListItemCompData) => {
                let aSot = TimerManager.Ins.getServerTime()
                {
                    let leaveTime = a.playerInfo.offlineTime || 0
                    let passTime = TimerManager.Ins.getServerTime() - leaveTime
                    if (passTime > 0 && leaveTime != 0) {
                        aSot = leaveTime

                    }
                }
                let bSot = TimerManager.Ins.getServerTime()
                {
                    let leaveTimeB = b.playerInfo.offlineTime || 0
                    let passTime = TimerManager.Ins.getServerTime() - leaveTimeB
                    if (passTime > 0 && leaveTimeB != 0) {
                        bSot = leaveTimeB
                    }
                }
                return -(aSot - bSot)
            })
        }


        this._sl_root.replaceAll(datalist)
    }


    private _updateList(arg1, args) {
        if (args && args[0]) {
            let type = args[0]
            if (type == this.teamType) {
                if (this.viewType_invite == viewTypeinvite.friend) {
                    let list = TeamExpeditionModule.Ins.getFriendList(this.teamType)
                    if (list) {
                        this._useList(list)
                    }
                }
            }
        }
    }


}
