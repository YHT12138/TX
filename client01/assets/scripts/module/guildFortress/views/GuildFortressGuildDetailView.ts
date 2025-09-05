/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战公会详情界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GuildBaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetGuildMembersR_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressBattlePlayerInfoVo } from "../battle/vos/GuildFortressBattlePlayerInfoVo";
import { GuildFortressGuildDetailViewHeroItem, IGuildFortressGuildDetailViewHeroItemData } from "../items/GuildFortressGuildDetailViewHeroItem";
import { GuildFortressFightType } from "../types/GuildFortressModuleEnum";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

export interface IGuildFortressGuildDetailViewData {
    guild: GuildBaseInfo_GameDef_S2C;
    fightType: GuildFortressFightType;
    /**要展示的玩家信息，传递该值点击时展示堡垒战内部玩家详情，否则展示外部玩家详情 */
    players?: GuildFortressBattlePlayerInfoVo[],
}

@RefClass
export class GuildFortressGuildDetailView extends BasePanel {
    private avatar_bg: GameSprite;
	private avatar: GameSprite;
	private guild_name_lb: cc.Label;
	private guild_server_lb: cc.Label;
	private guild_fightcap_lb: cc.Label;
	private member_list: ScrollerListComponent<IGuildFortressGuildDetailViewHeroItemData>;
    private _closeBtn: CommonButtonComponent;

    private _param: IGuildFortressGuildDetailViewData;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressGuildDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.avatar_bg = this.ResBase.getComponent("avatar_bg", GameSprite);
		this.avatar = this.ResBase.getComponent("avatar", GameSprite);
		this.guild_name_lb = this.ResBase.getComponent("guild_name_lb", cc.Label);
		this.guild_server_lb = this.ResBase.getComponent("guild_server_lb", cc.Label);
		this.guild_fightcap_lb = this.ResBase.getComponent("guild_fightcap_lb", cc.Label);
		this.member_list = this.ResBase.getComponent("member_list", ScrollerListComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this.member_list.setItemComponent(GuildFortressGuildDetailViewHeroItem);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetGuildMembersRResponse, this._onGetGuildMembersRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetGuildMembersRResponse, this._onGetGuildMembersRResponse, this);
    }

    public updateView(arg?: IGuildFortressGuildDetailViewData): void {
        super.updateView(arg);
        if (!arg?.guild) return;
        this._param = arg;

        if (!arg.players) {
            GuildFortressProxy.Ins.GetGuildMembersRequest({ guildId: arg.guild.id, isMonth: arg.fightType == GuildFortressFightType.Month });
            this.member_list.dataProvider = [];
        } else {
            let listData: IGuildFortressGuildDetailViewHeroItemData[] = [];
            arg.players.sort((a, b) => {
                return b.fightCap - a.fightCap;
            })
            arg.players.forEach((info, index) => {
                listData.push({ playerId: info.playerId, index, name: info.playerName, fight: info.fightCap, showOtherPlayPanel: false });
            })
            this.member_list.dataProvider = listData;
        }

        this._updateGuildInfo();
    }

    private _updateGuildInfo(): void {
        this.avatar_bg.source = `guild/ui/guild/${this._param.guild?.icon}` || "";
		this.avatar.source = `guild/ui/guild/${this._param.guild?.avatar}` || "";
		this.guild_name_lb.string = this._param.guild.name;
		this.guild_server_lb.string = `${this._param.guild.serverId}服`;
		this.guild_fightcap_lb.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(this._param.guild.fightCap)}`;
    }

    private _onGetGuildMembersRResponse(target: GuildFortressModule, args: any[]): void {
        let s2c: GetGuildMembersR_GuildFortress_S2C = args[0];
        if (s2c?.infos?.length) {
            let listData: IGuildFortressGuildDetailViewHeroItemData[] = [];
            s2c.infos.SortBy(SortType.Lower, 'fightCap');
            s2c.infos.forEach((info, index) => {
                listData.push({ playerId: info.playerId, index: index + 1, name: info.name, fight: info.fightCap, showOtherPlayPanel: true });
            })
            this.member_list.dataProvider = listData;
        }
    }
}