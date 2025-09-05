import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EGuildPositionType_Guild_Enum, GuildMember_Guild_S2C } from "../../../proxy/proto/GuildProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildModule } from "../GuildModule";
import { GuildModuleEventType } from "../types/GuildModuleEventType";
import { GameLabel } from "../../../extension/game/GameLabel";

const OfficialImg = {
	[EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter]: "guild/ui/guild/gonghui_img_jb3",
	[EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident]: "guild/ui/guild/gonghui_img_jb2",
	[EGuildPositionType_Guild_Enum.EGuildPositionTypePresident]: "guild/ui/guild/gonghui_img_jb1",
	[EGuildPositionType_Guild_Enum.EGuildPositionTypeNone]: "",
	[EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary]: "",
};
const OfficialTxt = {
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter]: "长老",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident]: "副盟主",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresident]: "盟主",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeNone]: "",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary]: "",
};

export type MemberItemCompData = GuildMember_Guild_S2C;

const { ccclass, property } = cc._decorator;
@ccclass
export class MemberItemComp extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Node)
	playerHeadNode: cc.Node = undefined;

	@property(GameSprite)
	offcial_img: GameSprite = undefined;

	@property(cc.Label)
	nameLb: cc.Label = undefined;

	@property(cc.Label)
	fightCapLb: cc.Label = undefined;

	@property(cc.Label)
	playerStateLb: cc.Label = undefined;

	@property(CommonButtonComponent)
	openOperationBtn: CommonButtonComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: MemberItemCompData;
	public get data(): MemberItemCompData {
		return this._data;
	}
	public set data(data: MemberItemCompData) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead: PlayerHeadDataComponent = undefined;

	onLoad() {
		this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._dataChange();
		}
	}

	private _dataChange() {
		let data = new PublicPlayerInfo_PlayerInfo_S2C();
		data.baseInfo = this.data.baseInfo;
		this.playerHead.data = data;

		this.offcial_img.source = OfficialImg[this.data.position];
		this.playerHead.node.getChildByName("offcialTxt").getComponent(cc.Label).string = OfficialTxt[this.data.position];

		this.nameLb.string = this.data.baseInfo.name;
		this.fightCapLb.string = NumberFormatUtils.formatNumStyle1(this.data.baseInfo.fightCap);

		let offLineStr = TimerManager.Ins.getTimeLeftDescBySecond(this.data.baseInfo.offlineTime > 0 ? TimerManager.Ins.getServerTime() - this.data.baseInfo.offlineTime : 0);
		// 超过三天显示三天前
		if (offLineStr.indexOf(i18n(i18n("天"))) != -1 && Number(offLineStr.substring(0, offLineStr.indexOf(i18n(i18n("天"))))) > 3) offLineStr = i18n("3天前");
		offLineStr = offLineStr.indexOf(i18n("月")) != -1 ? i18n("1个月前") : offLineStr;
		this.playerStateLb.string = offLineStr;
		if (offLineStr.indexOf(i18n("在线")) != -1) {
			this.playerStateLb.node.color = ColorUtils.hexToCCColor(0x414e1b);
		} else {
			this.playerStateLb.node.color = ColorUtils.hexToCCColor(0x74736a);
		}

		this.openOperationBtn.node.active = false;
		if (GuildModule.Ins.playerGuild.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary && PlayerModule.Ins.playerInfo.playerId != this.data.baseInfo.playerId) {
			this.openOperationBtn.node.active = true;
		}
	}

	private _onOpenOperationBtnTouchEndHandle() {
		let module: GuildModule = GuildModule.Ins;
		module.dispatchEvent(GuildModuleEventType.SelectGuildMemberOperateBtn, this);
	}

	onEnable() {
		this.openOperationBtn.addListener(BtnEventType.OnTouchEnd, this._onOpenOperationBtnTouchEndHandle, this);
	}

	onDisable() {
		this.openOperationBtn.removeListener(BtnEventType.OnTouchEnd, this._onOpenOperationBtnTouchEndHandle, this);
	}

	onDestroy() {}
}
