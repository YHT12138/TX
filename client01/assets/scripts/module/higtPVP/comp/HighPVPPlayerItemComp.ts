import { ConstLO } from "../../../config/ConstLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";

import { GameSprite } from "../../../extension/game/GameSprite";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FrameItemComp } from "../../player/FrameItemComp";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { EliminationArenaModule } from "../EliminationArenaModule";


const { ccclass, property } = cc._decorator;

export interface HighPVPPlayerItemCompData {
    /**玩家id */
    playerId: number
    /**如果玩家id为空，就显示数字*/
    posNum: number
    /**坐标位置 */
    posInfo: { x: number, y: number }

    nodeScale: number,
    /**组id */
    groupId?: number
}


@ccclass
export class HighPVPPlayerItemComp extends cc.Component {

    @property(cc.Label)
    playerName: cc.Label = null;

    @property(GameSprite)
    bg: GameSprite = null;

    @property(GameSprite)
    icon: GameSprite = null;

    @property(cc.Node)
    frame: cc.Node = null;

    @property(cc.Node)
    emptyNode: cc.Node = null;

    @property(cc.Node)
    numberOne: cc.Node = null;

    @property(cc.Node)
    nameBg: cc.Node = null;

    private _data: HighPVPPlayerItemCompData

    get data() {
        return this._data
    }
    set data(value: HighPVPPlayerItemCompData) {
        this._data = value
        if (this._data) {
            this.updateInfo()
        }
    }


    public updateInfo() {
        this.node.setPosition(this._data.posInfo.x, this._data.posInfo.y)
        let playerInfo: BaseInfo_GameDef_S2C = undefined;
        if (this._data.playerId) {
            playerInfo = EliminationArenaModule.Ins.getSchedulePlayerInfoById(this._data.playerId);
            this.playerName.string = playerInfo.name;

            this.avatar(playerInfo)
            this.icon.node.active = true
            this.emptyNode.active = false
            this.frame.getComponent(FrameItemComp).code = Number(playerInfo.frame)

        }
        else {
            this.emptyNode.active = true
            this.playerName.string = '虚位以待';
            this.icon.node.active = false;
            this.frame.getComponent(FrameItemComp).code = 0;
        }
        if (this._data.posNum == 1) {
            // this.frame.source = 'highPVP/ui/auto/wsdh_icon_guanjuntoux'
            // this.emptyNode.y = -10
            this.numberOne.active = true
            this.nameBg.y = -83
            this.playerName.node.y = -80;
            this.frame.active = false;

        }
        else {
            // this.frame.source = 'hangup/ui/common_img_touxiangk'
            // this.emptyNode.y = 0
            this.numberOne.active = false

            this.frame.active = true;


            //有头像框和没有头像框不一样
            if (playerInfo && playerInfo.frame) {
                this.nameBg.y = -71
                this.playerName.node.y = -69
            }
            else {
                this.nameBg.y = -53
                this.playerName.node.y = -51
            }
        }

        this.node.scale = this._data.nodeScale ?? 0.9;

    }


    private avatar(player: BaseInfo_GameDef_S2C) {
        let avatar = player?.avatar
        if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
        if (avatar.indexOf("https://") >= 0) {
            this.icon.source = avatar

        } else {
            this.icon.source = ResPathUtils.getShuzhiPath(avatar)
        }
    }
    private _blockArrest: boolean = true;

    /**打开玩家详情界面时禁止抓捕为仆从的提示语 */
    public blockArrestTips: string = '无法抓捕仆从';
    private showDetail() {
        if (!this.data.playerId) {
            return
        }

        let id = this.data?.playerId
        if (id) {
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: this._blockArrest, blockArrestTips: this.blockArrestTips })
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel)
            }
        }

    }


    protected onEnable(): void {
        this.icon.node.parent.on(cc.Node.EventType.TOUCH_END, this.showDetail, this)

    }

    protected onDisable(): void {
        this.icon.node.parent.off(cc.Node.EventType.TOUCH_END, this.showDetail, this)
    }


}
