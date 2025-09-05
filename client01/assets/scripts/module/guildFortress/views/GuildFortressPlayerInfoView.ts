/*
 * @Author: yg
 * @Date: 2023/05/28
 * @Description: 堡垒战玩家详细信息界面
 */

import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GetGuildFortressHeroInfoR_GuildFortress_S2C, GuildFortressHeroInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressPlayerInfoViewHeroItem } from "../items/GuildFortressPlayerInfoViewHeroItem";
import { GuildFortressPlayerItem } from "../items/GuildFortressPlayerItem";

export interface IGuildFortressPlayerInfoViewData {
    playerId: number;
}

@RefClass
export class GuildFortressPlayerInfoView extends BasePanel {
    private _guildFortressPlayerItem: GuildFortressPlayerItem;
    private _playerName: GameLabel;
    private _playerGuild: GameLabel;
    private _playerPower: GameLabel;
    private _playerfight: GameLabel;
    private _serverTxt: GameLabel;
    private _closeBtn: CommonButtonComponent;
    private _heros: GuildFortressPlayerInfoViewHeroItem[];

    private _param: IGuildFortressPlayerInfoViewData;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressPlayerInfoView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._guildFortressPlayerItem = this.ResBase.getComponent("guildFortressPlayerItem", GuildFortressPlayerItem);
        this._playerName = this.ResBase.getComponent("playerName", GameLabel);
        this._playerGuild = this.ResBase.getComponent("playerGuild", GameLabel);
        this._playerPower = this.ResBase.getComponent("playerPower", GameLabel);
        this._playerfight = this.ResBase.getComponent("playerfight", GameLabel);
        this._serverTxt = this.ResBase.getComponent("serverTxt", GameLabel);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._heros = [];
        for (let i = 1; i <= 5; ++i) {
            this._heros[i - 1] = this.ResBase.getComponent(`hero${i}`, GuildFortressPlayerInfoViewHeroItem);
        }

        this._guildFortressPlayerItem.blockTouch = true;
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IGuildFortressPlayerInfoViewData): void {
        super.updateView(arg);
        if (!arg?.playerId) return;
        this._param = arg;

        this._updateInfo();
        this._updateFormation();

        GuildFortressProxy.Ins.GetGuildFortressHeroInfoRequest({ playerId: this._param.playerId }, [(s2c: GetGuildFortressHeroInfoR_GuildFortress_S2C) => {
            this._updateFormation(s2c?.heroList);
        }])
    }

    private _updateInfo(): void {
        let playerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(this._param.playerId);
        if (playerInfo) {
            this._guildFortressPlayerItem.data = { playerId: playerInfo.playerId };
            this._playerName.string = playerInfo.playerName;
            this._playerPower.string = `精力值：${playerInfo.curPower}`;
            this._playerfight.string = `阵容战力：${NumberFormatUtils.formatNumStyle1(playerInfo.fightCap)}`;
            this._serverTxt.string = `${playerInfo.serverId}服`;
            let guildInfo = GuildFortressBattleMgr.Ins.getGuildInfo(playerInfo.guildId);
            this._playerGuild.string = `蝶屋：${guildInfo?.name}`;
        }
    }

    private _updateFormation(heroList?: List<GuildFortressHeroInfo_GuildFortress_S2C>): void {
        if (heroList?.length) {
            let playerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(this._param.playerId);
            let map: { [pos: number]: boolean } = {};
            heroList.forEach((heroInfo) => {
                let pos = heroInfo.hero?.pos;
                if (pos) {
                    map[pos] = true;
                    this._heros[pos - 1].data = { heroInfo: heroInfo, hpPercent: playerInfo ? (playerInfo.curPower / playerInfo.maxPower) : 1 };
                }
            })
            for (let i = 0; i < this._heros.length; ++i) {
                if (!map[i + 1]) {
                    this._heros[i].data = {};
                }
            }
        } else {
            this._heros.forEach((item) => {
                item.data = {};
            })
        }
    }
}