import { IListItem } from "../../component/ui/list/ListView";
import { AvatarLO } from "../../config/AvatarLO";
import { ConstLO } from "../../config/ConstLO";
import { SummonerDermaLO } from "../../config/SummonerDermaLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";

import { GameSprite } from "../../extension/game/GameSprite";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum, TickMember_TeamExpedition_C2S } from "../../proxy/proto/TeamExpeditionProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

import { OtherPlayerInfoPanel } from "../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../player/PlayerInfoPanel";
import { PlayerModule } from "../player/PlayerModule";
import { TeamExpeditionModule } from "./TeamExpeditionModule";
import { TeamPlayerState, TeamHallMainView, TeamHallMainViewData } from "./TeamHallMainView";

const { ccclass, property } = cc._decorator;

export interface TeamMemberItemData {
    playerInfo: BaseInfo_GameDef_S2C
    labelStr?: string,
    teamType: TeamType_TeamExpedition_Enum
}

@ccclass
export class TeamMemberItem extends cc.Component implements IListItem {

    @property(cc.Node)
    haveTeamNode: cc.Node = null

    @property(cc.Node)
    unTeamNode: cc.Node = null

    @property(cc.Node)
    btnNode: cc.Node = null

    @property(GameButton)
    offBtn: GameButton = null

    @property(GameButton)
    lookBtn: GameButton = null

    @property(cc.Label)
    playerName: cc.Label = null;

    @property(cc.Label)
    labelStr: cc.Label = null;

    @property(RoleSpine)
    roleModule: RoleSpine = null

    @property(cc.Node)
    playerHead: cc.Node = null

    @property(CommonButtonComponent)
    inviteBtn: CommonButtonComponent = null


    @property(CommonButtonComponent)
    traLeaderBtn: CommonButtonComponent = null


    @property(cc.Node)
    addNode: cc.Node = null

    private _data: TeamMemberItemData = undefined

    private _tween: cc.Tween<cc.Node> = undefined

    public index: number;

    get data() {
        return this._data
    }
    set data(value: TeamMemberItemData) {
        this._data = value
        this.stopTween()

        if (value.playerInfo) {
            this.unTeamNode.active = false
            this.haveTeamNode.active = true
            this.playerName.string = this._data.playerInfo.name

            if (this.roleModule) {
                let skinCode = this._data.playerInfo.dermaCode
                let skinConfig = SummonerDermaLO.get(skinCode)
                let a = AvatarLO.get(skinConfig.code).model
                let b = ResPathUtils.getModelPath(`${a}/${a}`);
                this.roleModule.source = b
                if (this._data.labelStr) {
                    this.labelStr.node.opacity = 255
                    this.labelStr.string = this._data.labelStr
                }
                else {
                    this.labelStr.node.opacity = 0
                }
                this.roleModule.node.y = -55
                this.roleModule.node.scale = 0.45
            }

            if (this.playerHead) {
                let path = ""
                let avatar = this._data.playerInfo.avatar;
                if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0];
                if (avatar.indexOf("https://") >= 0) {
                    path = avatar;
                } else {
                    path = ResPathUtils.getShuzhiPath(avatar);
                }
                this.playerHead.getChildByName("img_avatar").getComponent(GameSprite).source = path
            }
        }
        else {
            //空的
            this.unTeamNode.active = true
            this.haveTeamNode.active = false
            if (this.playerHead) {
                this.playerHead.getChildByName("img_avatar").getComponent(GameSprite).source = ""
            }
          
            if (this.addNode) {
                this.addNode.opacity = 255
                this._tween = cc.tween<cc.Node>(this.addNode)
                    .to(2, { opacity: 0 })
                    .to(2, { opacity: 255 })
                    .union()
                    .repeatForever()
                    .start()
            }

        }
        this.btnNode.active = false
    }



    protected onEnable(): void {
        this.stopTween()

        this.btnNode.active = false
        if (this.offBtn) {
            this.offBtn.addListener(BtnEventType.OnTouchEnd, this.offFun, this)
        }
        if (this.lookBtn) {
            this.lookBtn.addListener(BtnEventType.OnTouchEnd, this.lookFun, this)
        }

        this.unTeamNode.on(cc.Node.EventType.TOUCH_END, this._inviteFun, this)
        this.haveTeamNode.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

        if (this.traLeaderBtn) {
            this.traLeaderBtn.addListener(BtnEventType.OnTouchEnd, this.tranLeaderFun, this)
        }
    }

    protected onDisable(): void {
        this.stopTween()
        this.btnNode.active = false
        if (this.offBtn) {
            this.offBtn.removeListener(BtnEventType.OnTouchEnd, this.offFun, this)
        }
        if (this.lookBtn) {
            this.lookBtn.removeListener(BtnEventType.OnTouchEnd, this.lookFun, this)
        }
        this.unTeamNode.off(cc.Node.EventType.TOUCH_END, this._inviteFun, this)
        this.haveTeamNode.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)
        if (this.traLeaderBtn) {
            this.traLeaderBtn.removeListener(BtnEventType.OnTouchEnd, this.tranLeaderFun, this)
        }
    }


    private stopTween() {
        if (this._tween) {
            this._tween.stop()
            this._tween = undefined
        }
    }


    /**空位子邀请好友 */
    private _inviteFun() {
        if (this._data.playerInfo) return
        let a: TeamHallMainViewData = {
            teamType: this._data.teamType

        }
        UIMgr.Ins.open(TeamHallMainView, UILayerType.View, a)
    }


    /**有位置才能点击 */
    private clickFun() {
        if (!this._data.playerInfo) return

        if(this._data.playerInfo.playerId == PlayerModule.Ins.playerInfo.playerId){
            return;
        }

        this.btnNode.active = !this.btnNode.active
        if (this.btnNode.active) {
            this.lookBtn.node.active = true
            //队长才能踢人
            let mySelf = TeamExpeditionModule.Ins.getSelfState(this._data.teamType)
            if (mySelf == TeamPlayerState.captain) {
                this.offBtn.node.active = true
                if (this.traLeaderBtn) {
                    this.traLeaderBtn.node.active = true
                }
            }
            else {
                this.offBtn.node.active = false
                if (this.traLeaderBtn) {
                    this.traLeaderBtn.node.active = false
                }
            }
        }
    }

    //查看队员详情
    private lookFun() {
        if (this.data.playerInfo.playerId) {
            let id = this.data.playerInfo.playerId
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: false, blockArrestTips: "无法抓捕仆从" })
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel)
            }
        }

    }


    //踢人
    private offFun() {
        let mySelf = TeamExpeditionModule.Ins.getSelfState(this._data.teamType)
        if (mySelf == TeamPlayerState.captain) {
            let data: TickMember_TeamExpedition_C2S = {
                playerId: this._data.playerInfo.playerId,
                teamType: this._data.teamType
            }
            TeamExpeditionModule.Ins.tickMemberRequest(data)
        }
    }


    //转移队长
    private tranLeaderFun() {
        let mySelf = TeamExpeditionModule.Ins.getSelfState(this._data.teamType)
        if (mySelf == TeamPlayerState.captain) {
            TeamExpeditionModule.Ins.transLeaderRequest(this._data.teamType, this._data.playerInfo.playerId)
        }

    }


}
