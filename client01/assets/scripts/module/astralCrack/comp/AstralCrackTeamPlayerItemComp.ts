import { ConstLO } from "../../../config/ConstLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../../proxy/proto/TeamExpeditionProto";
import { TeamHallMainViewData, TeamHallMainView } from "../../TeamExpeditionModule/TeamHallMainView";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";


const { ccclass, property } = cc._decorator;


export interface AstralCrackTeamPlayerItemCompData {
    playerInfo: BaseInfo_GameDef_S2C
    teamType: TeamType_TeamExpedition_Enum
}

@ccclass
export class AstralCrackTeamPlayerItemComp extends cc.Component {

    @property(GameLabel)
    playerName: GameLabel = null;

    @property(GameSprite)
    playerIcon: GameSprite = null;


    @property(cc.Node)
    addNode: cc.Node = null;

    private _addTween: cc.Tween = undefined;

    private _data: AstralCrackTeamPlayerItemCompData = undefined;
    get data() {
        return this._data
    }
    set data(value: AstralCrackTeamPlayerItemCompData) {
        this._data = value;
        this._stopTween();
        if (this._data.playerInfo) {
            this.playerIcon.node.active = true;
            this.addNode.parent.active = false;
            this.playerName.string = this._data.playerInfo.name;


            let path = ""
            let avatar = this._data.playerInfo.avatar;
            if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0];
            if (avatar.indexOf("https://") >= 0) {
                path = avatar;
            } else {
                path = ResPathUtils.getShuzhiPath(avatar);
            }
            this.playerIcon.source = path;
        }
        else {
            this.playerIcon.node.active = false;
            this.addNode.parent.active = true;
            this.playerName.string = '';
            this._setTween();
        }
    }

    private _setTween() {
        if (this.addNode) {
            this.addNode.opacity = 255
            this._addTween = cc.tween<cc.Node>(this.addNode)
                .to(2, { opacity: 0 })
                .to(2, { opacity: 255 })
                .union()
                .repeatForever()
                .start()
        }
    }

    private _stopTween() {
        if (this._addTween) {
            this._addTween.stop();
            this._addTween = undefined;
        }
    }
    private _openPlayerInfoView() {
        if (this.data.playerInfo.playerId) {
            let id = this.data.playerInfo.playerId
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: false, blockArrestTips: "无法抓捕仆从" })
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel)
            }
        }
    }

    private _openInviteView() {
        if (this._data.playerInfo) return
        let a: TeamHallMainViewData = {
            teamType: this._data.teamType

        }
        UIMgr.Ins.open(TeamHallMainView, UILayerType.View, a)

    }

    protected onEnable(): void {
        this.playerIcon.node.parent.on(cc.Node.EventType.TOUCH_END, this._openPlayerInfoView, this);
        this.addNode.parent.on(cc.Node.EventType.TOUCH_END, this._openInviteView, this);

    }

    protected onDisable(): void {
        this._stopTween();
        this.playerIcon.node.parent.off(cc.Node.EventType.TOUCH_END, this._openPlayerInfoView, this);
        this.addNode.parent.off(cc.Node.EventType.TOUCH_END, this._openInviteView, this);

    }

}
