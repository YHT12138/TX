/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒战报名界面公会item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { GuildLevelUpgradeLO } from "../../../config/GuildLevelUpgradeLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GuildBaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildDetailView, IGuildDetailViewData } from "../../guild/GuildDetailView";
import { GuildFortressFightType } from "../types/GuildFortressModuleEnum";
import { GuildFortressGuildDetailView, IGuildFortressGuildDetailViewData } from "../views/GuildFortressGuildDetailView";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressEntryViewGuildItemData {
    guildInfo: GuildBaseInfo_GameDef_S2C;
    fightType: GuildFortressFightType;
}

@ccclass
export class GuildFortressEntryViewGuildItem extends BaseComponent implements IListItem {
    @property(GameSprite)
	public guild_bg: GameSprite = undefined;
	@property(GameSprite)
	public guild_avatar: GameSprite = undefined;
    @property(cc.Label)
	public guild_num: cc.Label = undefined;
    @property(cc.Label)
    public guildName: cc.Label = undefined;
    @property(cc.Label)
	public server_num: cc.Label = undefined;
    @property(cc.Label)
    public guildFight: cc.Label = undefined;
    @property(CommonButtonComponent)
    public detailBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
	public guildHead: cc.Node = undefined;


    public index: number;
    private _data: IGuildFortressEntryViewGuildItemData;

    public get data(): IGuildFortressEntryViewGuildItemData {
        return this._data;
    }

    public set data(data: IGuildFortressEntryViewGuildItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressEntryViewGuildItemData): void {
        if (!data) return;
        this._data = data;

        let guildBaseInfo = data.guildInfo;
        if (guildBaseInfo) {
            let guildCfg = GuildLevelUpgradeLO.get(guildBaseInfo.level);

            this.guild_bg && (this.guild_bg.source = `guild/ui/guild/${guildBaseInfo.icon}`);
            this.guild_avatar && (this.guild_avatar.source = `guild/ui/guild/${guildBaseInfo.avatar}`);
            this.guildName.string = guildBaseInfo.name;
            this.guild_num && (this.guild_num.string = `${guildBaseInfo.num}/${guildCfg.mLimit}`);
            if (this.server_num) {
                if (guildBaseInfo.serverId) {
                    this.server_num.string = i18n`[${guildBaseInfo.serverId}服]`;
                } else {
                    this.server_num.string = "";
                }
            }
            this.guildFight.string = NumberFormatUtils.formatNumStyle1(guildBaseInfo.fightCap);
        }
    }

    public onEnable(): void {
        this.detailBtn.addListener(BtnEventType.OnTouchTap,  this._onDetailBtnClick, this);
        this.guildHead.on(cc.Node.EventType.TOUCH_END, this._onGuildHeadClick, this);
    }

    public onDisable(): void {
        this.detailBtn.removeListener(BtnEventType.OnTouchTap,  this._onDetailBtnClick, this);
        this.guildHead.off(cc.Node.EventType.TOUCH_END, this._onGuildHeadClick, this);
    }

    private _onDetailBtnClick(): void {
        let data = this.data;
        let guildInfo = data?.guildInfo;
        if (guildInfo) {
            let param: IGuildFortressGuildDetailViewData = {
                guild: guildInfo,
                fightType: data.fightType
            }
            UIMgr.Ins.open(GuildFortressGuildDetailView, UILayerType.View, param);
        }
    }

    private _onGuildHeadClick(): void {
        let guildId = this.data?.guildInfo?.id;
        if (guildId) {
            let param: IGuildDetailViewData = {
                guildId: guildId
            }
            UIMgr.Ins.open(GuildDetailView, UILayerType.View, param);
        }
    }
}