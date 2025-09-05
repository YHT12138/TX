import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SortType } from "../../extension/basecore/SortType";
import { GameSprite } from "../../extension/game/GameSprite";
import { GetGuildMemberList_Guild_C2S, GuildMember_Guild_S2C } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { GuildWarMemberItem } from "./components/GuildWarMemberItem";
import { GuildWarMemberItemVo } from "./vos/GuildWarMemberItemVo";
import { GuildWarMemberViewVo } from "./vos/GuildWarMemberViewVo";

@RefClass
export class GuildWarMemberView extends GuildBasePanel {
	private avatar_bg: GameSprite;
	private avatar: GameSprite;
	private guild_name_lb: cc.Label;
	private guild_server_lb: cc.Label;
	private guild_fightcap_lb: cc.Label;
	private member_list: ScrollerListComponent<GuildWarMemberItemVo>;

	private _params: GuildWarMemberViewVo = undefined;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_member_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.avatar_bg = this.ResBase.getComponent("avatar_bg", GameSprite);
		this.avatar = this.ResBase.getComponent("avatar", GameSprite);
		this.guild_name_lb = this.ResBase.getComponent("guild_name_lb", cc.Label);
		this.guild_server_lb = this.ResBase.getComponent("guild_server_lb", cc.Label);
		this.guild_fightcap_lb = this.ResBase.getComponent("guild_fightcap_lb", cc.Label);
		this.member_list = this.ResBase.getComponent("member_list", ScrollerListComponent);
		this.member_list.setItemComponent(GuildWarMemberItem);
	}

	public initRunData(args: GuildWarMemberViewVo) {
		super.initRunData();
		this._params = args;

		let c2s: GetGuildMemberList_Guild_C2S = new GetGuildMemberList_Guild_C2S();
		c2s.guildId = this._params.guild.id;
		GuildProxy.Ins.GetGuildMemberListRequest(c2s);

		this.avatar_bg.source = `guild/ui/guild/${this._params.guild?.icon}` || "";
		this.avatar.source = `guild/ui/guild/${this._params.guild?.avatar}` || "";
		this.guild_name_lb.string = this._params.guild.name;
		this.guild_server_lb.string = this._params.guild.serverName;
		this.guild_fightcap_lb.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(this._params.guild.fightCap)}`;
	}

	protected addEvents() {
		super.addEvents();
		GuildModule.Ins.addListener(GuildModuleEventType.GetGuildMemberListRResponse, this._onGetGuildMemberListRResponseHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		GuildModule.Ins.removeListener(GuildModuleEventType.GetGuildMemberListRResponse, this._onGetGuildMemberListRResponseHandler, this);
	}

	private _onGetGuildMemberListRResponseHandler(target: GuildModule, args: [List<GuildMember_Guild_S2C>]) {
		let list = args[0];
		if (!list) {
			PopMgr.Ins.show(i18n("获取蝶屋成员信息失败，请关闭后重新打开！"));
			return;
		}

		list.sort((guildA: GuildMember_Guild_S2C, guildB: GuildMember_Guild_S2C) => {
			return guildB.baseInfo.fightCap - guildA.baseInfo.fightCap;
		});

		let listData: GuildWarMemberItemVo[] = [];
		list.forEach((info: GuildMember_Guild_S2C, index: number) => {
			let vo = new GuildWarMemberItemVo();
			vo.info = info;
			vo.index = index + 1;
			listData.push(vo);
		});

		this.member_list.dataProvider = listData;
	}
}
