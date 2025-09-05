
import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { ConstLO } from "../../config/ConstLO";
import { PlayerLevelUpgradeLO } from "../../config/PlayerLevelUpgradeLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BtnFuncCompoment } from "../../core/view/compoment/BtnFuncCompoment";
import { IChosenItemDataInfo } from "../../core/view/interfaces/IChosenItemDataInfo";
import { List } from "../../extension/basecore/List";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C, Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { RechargeMgr } from "../recharge/RechargeMgr";
import { ModifyAvatarPanel } from "./ModifyAvatarPanel";
import { OtherPlayerInfoPanel } from "./OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "./PlayerInfoPanel";
import { PlayerModule } from "./PlayerModule";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";


export interface PlayerHeadInfo {
    // 基础信息
    baseInfo?: BaseInfo_GameDef_S2C;

    // 宠物列表
    heroList?: List<Hero_GameDef_S2C>;

    //只给id 剩下组件处理
    playerId?: number;

    // 使用自定义点击事件
    useAutoCB?: (data: PlayerHeadInfo) => void;


}


const { ccclass } = cc._decorator;

@ccclass
export class PlayerHeadDataComponent extends ListItemRenderComponent<PlayerHeadInfo> {

    private _clickHead: boolean = true;

    public set clickHead(e: boolean) {
        this._clickHead = e;

        this.getComponent(GameButton).enabled = e;
        this.getComponent(BtnFuncCompoment).enabled = e;
    }

    public get clickHead(): boolean {
        return this._clickHead;
    }

    /**打开玩家详情界面时禁止抓捕为仆从 */
    private _blockArrest: boolean = false;
    public get blockArrest(): boolean {
        return this._blockArrest;
    }
    public set blockArrest(value: boolean) {
        this._blockArrest = value;
    }

    /**打开玩家详情界面时禁止抓捕为仆从的提示语 */
    public blockArrestTips: string = '无法抓捕仆从';

    dataChanged() {
        if (!this.data) return
        if (!this.data.baseInfo) {
            if (this.data.playerId) {
                PlayerModule.Ins.getPublicPlayerData(this.data?.playerId, 0, 60, this.node.uuid)
            }
            return
        }
        super.dataChanged()
    }


    imgBg() {
        return { source: '' }
    }

    avatar() {
        if (!this.data) return { source: "" }
        let avatar = this.data?.baseInfo?.avatar
        if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
        if (avatar.indexOf("https://") >= 0) {
            return { source: avatar }
        } else {
            return { source: ResPathUtils.getShuzhiPath(avatar) }
        }
    }

    imgFrame() {
        if (this._data && this._data.baseInfo && this._data.baseInfo && this._data.baseInfo.frame) {
            return { code: Number(this._data.baseInfo.frame) }
        }
        return { code: 0 }
    }

    level() {
        let level = this.data?.baseInfo?.level
        if (!level) level = 0
        return { string: level + "" }
    }

    vipLevel() {
        let playerId = this.data?.baseInfo?.playerId
        let vipLevel = 0
        if (playerId == PlayerModule.Ins.playerInfo.playerId) {
            vipLevel = PlayerModule.Ins.playerVip.vipLevel;
        }
        console.log("vipLevel", vipLevel);
        return { string: vipLevel + "" }
    }

    fightCap() {
        let fightCap = this.data?.baseInfo?.fightCap
        if (!fightCap) fightCap = 0
        return { string: fightCap + "" }
    }

    playerName() {
        let name = this.data?.baseInfo?.name
        if (!name) name = ""
        return { string: name + "" }
    }
    playerId() {
        let playerId = this.data?.baseInfo?.playerId
        if (!playerId) playerId = 0
        return { string: playerId + "" }
    }

    exp() {
        if (!this.data) return { string: "0" }
        let playerId = this.data.baseInfo?.playerId
        let exp = 0
        if (playerId == PlayerModule.Ins.playerInfo.playerId) {
            exp = PlayerModule.Ins.playerInfo.exp || 0
        }
        return { string: exp + "" }
    }

    expText() {
        if (!this.data) return { string: "" }
        let exp = this.exp().string
        let level = this.data.baseInfo?.level
        let config = PlayerLevelUpgradeLO.get(level || 0)
        if (config) {
            return { string: `${exp}/${config.exp}` }
        }
        return { string: "" }
    }

    maxExp() {
        let level = this.data.baseInfo?.level
        let config = PlayerLevelUpgradeLO.get(level || 0)
        if (config) {
            return { string: `${config.exp}` }
        }
    }

    expProgress() {
        if (!this.data) return { progress: 0 }
        let exp = parseInt(this.exp()?.string)
        let level = this.data.baseInfo?.level
        let config = PlayerLevelUpgradeLO.get(level || 0)
        if (config) {
            return { progress: exp / config.exp }
        }
        return { progress: 0 }
    }

    guildName() {
        if (this.data.baseInfo.guild) {
            let name = this.data.baseInfo.guild.name
            return { string: name }
        }
        return { string: i18n("暂无蝶屋") }
    }

    heros() {
        let heros = this.data?.heroList?.getArray() || []
        let herosDatas: IChosenItemDataInfo[] = []
        for (let index = 0; index < 6; index++) {
            herosDatas.push({
                vo: undefined,
                chosen: true,
            })
        }
        let index = 0
        heros.forEach(e => {
            if (e && e.code) {
                herosDatas[index].vo = e
                herosDatas[index].chosen = false

                if (this.data?.baseInfo?.playerId != PlayerModule.Ins.playerInfo.playerId) {
                    herosDatas[index].vo.uuid = undefined
                    herosDatas[index].vo.type = EEntityType_Common_Enum.EEntityTypeHero
                }
                index++
            }
        })
        if (this.data?.heroList) {
            return { dataProvider: herosDatas }
        }
    }


    lb_server() {
        return { string: "S" + this.data.baseInfo.serverId }
    }

    onDisable() {
        super.onDisable && super.onDisable()
        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
    }
    onEnable() {
        super.onEnable && super.onEnable()
        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
        if (this.data && this.data.playerId && !this.data.baseInfo) {
            PlayerModule.Ins.getPublicPlayerData(this.data?.playerId, 0, 60, this.node.uuid)
        }
    }

    public openVip() {
        // JumpMgr.Ins.jumpTo(MODULE_Common_Enum.VIP)
        RechargeMgr.Ins.openVipView();
    }

    public openModifyAvatar() {
        UIMgr.Ins.open(ModifyAvatarPanel, UILayerType.View);
    }

    public onPublicPlayerInfoR(playermodule: any, args: any[]) {
        let id = this.data?.playerId || this.data?.baseInfo?.playerId
        if (id) {
            let info: PublicPlayerInfo_PlayerInfo_S2C = args[0];
            let uuid = args[1]
            // if ((info && info.baseInfo.playerId == id) && uuid == this.node.uuid) {
            if (info && info.baseInfo.playerId == id) {
                this.data.baseInfo = info.baseInfo
                this.data.heroList = info.heroList
                this.dataChanged()
            }
        }
    }

    showDetail() {
        if (!this.data) {
            return
        }
        if (this.data?.useAutoCB) {
            this.data?.useAutoCB(this.data)
        } else {
            let id = this.data?.playerId || this.data.baseInfo?.playerId
            if (id) {
                if (this.data.baseInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
                    JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: this.blockArrest, blockArrestTips: this.blockArrestTips })
                } else {
                    JumpMgr.Ins.jumpTo(PlayerInfoPanel)
                }
            }
        }
    }

}

