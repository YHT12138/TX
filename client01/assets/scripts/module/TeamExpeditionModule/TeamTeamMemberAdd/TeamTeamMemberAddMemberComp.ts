import { IListItem } from "../../../component/ui/list/ListView";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";



const { ccclass, property } = cc._decorator;

export interface TeamTeamMemberAddTeamMemberCompData {
    PlayerHeadInfo: BaseInfo_GameDef_S2C,
}

/**
 *
 * 组队活动--队员--大厅推荐列表--队员组件
 */
@ccclass
export class TeamTeamMemberAddTeamMemberComp extends cc.Component implements IListItem {

    @property(cc.Node)
    playerInfo: cc.Node = null;



    @property(cc.Node)
    emptyNode: cc.Node = null;

    public index: number;

    private _data: TeamTeamMemberAddTeamMemberCompData = undefined
    get data() {
        return this._data
    }

    set data(value: TeamTeamMemberAddTeamMemberCompData) {
        this._data = value;
        if (this._data.PlayerHeadInfo) {
            this.emptyNode.opacity = 0
            this.playerInfo.active = true
            this.playerInfo.getComponent(PlayerHeadDataComponent).data = this._data.PlayerHeadInfo


        }
        else {
            this.emptyNode.opacity = 255
            this.playerInfo.active = false

        }
    }




}
