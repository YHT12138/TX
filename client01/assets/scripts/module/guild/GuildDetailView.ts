/*
 * @Author: yg
 * @Date: 2023/06/02
 * @Description: 通用公会详情界面
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GuildLevelUpgradeLO } from "../../config/GuildLevelUpgradeLO";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { GuildBaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetGuildBaseAndMembersR_Guild_S2C, GetGuildBaseAndMembers_Guild_C2S, GuildMember_Guild_S2C } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildModule } from "./GuildModule";
import { GuildDetailViewPlayerItem, IGuildDetailViewPlayerItemData } from "./component/GuildDetailViewPlayerItem";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

export interface IGuildDetailViewData {
    guildId: number;
}

@RefClass
export class GuildDetailView extends BasePanel {
    private _avatarBgImg: GameSprite;
    private _avatarIconImg: GameSprite;
    private _guildName: GameLabel;
    private _guildLevel: GameLabel;
    private _guildFight: GameLabel;
    private _guildServer: GameLabel;
    private _memberNumTxt: GameLabel;
    private _guildMemberList: ScrollerListComponent<IGuildDetailViewPlayerItemData>;
    private _closeBtn: CommonButtonComponent;

    // private _data: 

    public constructor() {
        super();
        this.skinName = "guild/prefabs/view/guildDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._avatarBgImg = this.ResBase.getComponent("avatarBgImg", GameSprite);
        this._avatarIconImg = this.ResBase.getComponent("avatarIconImg", GameSprite);
        this._guildName = this.ResBase.getComponent("guildName", GameLabel);
        this._guildLevel = this.ResBase.getComponent("guildLevel", GameLabel);
        this._guildFight = this.ResBase.getComponent("guildFight", GameLabel);
        this._guildServer = this.ResBase.getComponent("guildServer", GameLabel);
        this._memberNumTxt = this.ResBase.getComponent("memberNumTxt", GameLabel);
        this._guildMemberList = this.ResBase.getComponent("guildMemberList", ScrollerListComponent);
        this._guildMemberList.setItemComponent(GuildDetailViewPlayerItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        GuildModule.Ins.addListener(GuildModuleEventType.GetGuildBaseAndMembersRResponse, this._updateView, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        GuildModule.Ins.removeListener(GuildModuleEventType.GetGuildBaseAndMembersRResponse, this._updateView, this);
    }

    public initRunData(arg?: IGuildDetailViewData): void {
        super.initRunData(arg);



        let c2s = new GetGuildBaseAndMembers_Guild_C2S();
        c2s.guildId = arg.guildId;
        GuildProxy.Ins.GetGuildBaseAndMembersRequest(c2s);
    }

    private _updateView(target , args: any[]){

        console.log("数据", args);
        let s2c = args[0] as GetGuildBaseAndMembersR_Guild_S2C;

        this._updateGuildBaseInfo(s2c.info);
        this._updateGuildMemberList(s2c.memberList);
    }

    

    private _updateGuildBaseInfo(info: GuildBaseInfo_GameDef_S2C): void {

        this._avatarIconImg.source = info.avatar ? `guild/ui/guild/${info.avatar}` : "guild/ui/guild/gonghui_img_qizi1";
		this._avatarBgImg.source = info.icon ? `guild/ui/guild/${info.icon}` : "guild/ui/guild/gonghui_img_tuan1";

        this._guildName.string = info.name;
        this._guildLevel.string = `Lv.${info.level}`;
        this._guildFight.string = NumberFormatUtils.formatNumStyle1(info.fightCap);
        this._guildServer.string = `${info.serverId}服`;
        let guildLevelCfg = GuildLevelUpgradeLO.get(info.level);
        this._memberNumTxt.string = `${info.num}/${guildLevelCfg.mLimit}`;
    }

    private _updateGuildMemberList(memberList: List<GuildMember_Guild_S2C>): void {
        let listData: IGuildDetailViewPlayerItemData[] = [];

        for (let i = 0; i < memberList.length; i++) {
            let t = memberList[i];
            listData.push(t)
        }


        this._guildMemberList.dataProvider = listData;
    }
}