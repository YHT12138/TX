import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EGuildActionLogType_Guild_Enum, GuildMember_Guild_S2C } from "../../../proxy/proto/GuildProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { GuildModule } from "../GuildModule";
import { GuildLogItemVo } from "../vos/GuildLogItemVo";
import { GameMgr } from "../../../core/manager/GameMgr";

const operMapToStr = {
	[EGuildActionLogType_Guild_Enum.Quit]: "退出了蝶屋",
	[EGuildActionLogType_Guild_Enum.Join]: "加入了蝶屋",
	[EGuildActionLogType_Guild_Enum.Devote]: "进行了签到",
	[EGuildActionLogType_Guild_Enum.TickOut]: "被踢出了蝶屋",
};

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildLogItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Node)
	bg_img: cc.Node = undefined;

	@property(cc.Label)
	content_lb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildLogItemVo;
	public get data(): GuildLogItemVo {
		return this._data;
	}
	public set data(data: GuildLogItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onEnable() {
		PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.bg_img.active = false;
			if (this._data.partition) {
				this.bg_img.active = true;
				this.content_lb.string = `·${this._data.operDateStr}`;
				this.content_lb.fontSize = 30;
			} else {
				let operDate = new Date(GameMgr.Ins.changeLocalTime(this._data.logInfo.dt) * 1000);
				this.content_lb.fontSize = 30;
				let menberInfo: GuildMember_Guild_S2C = GuildModule.Ins.getMemberByPlayerId(this._data.logInfo.playerId);
				if (menberInfo) {
					this.content_lb.string = `    ${operDate.getHours()}:${operDate.getMinutes()}:${operDate.getSeconds() > 9 ? operDate.getSeconds() : "0" + operDate.getSeconds()}  ${menberInfo.baseInfo.name}${i18n(operMapToStr[this._data.logInfo.logType])}`;
				} else {
					PlayerModule.Ins.getPublicPlayerData(this._data.logInfo.playerId, MODULE_Common_Enum.Guild);
				}
			}
		}
	}

	onDisable() {
		PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this);
	}

	private onPublicPlayerInfoR(playermodule: any, args: any[]) {
		let info: PublicPlayerInfo_PlayerInfo_S2C = args[0];
		if (!info || !this._data.logInfo || info.baseInfo.playerId != this._data.logInfo.playerId) {
			return;
		}

		let operDate = new Date(GameMgr.Ins.changeLocalTime(this._data.logInfo.dt) * 1000);
		this.content_lb.string = `${operDate.getHours()}:${operDate.getMinutes()}:${operDate.getSeconds() > 9 ? operDate.getSeconds() : "0" + operDate.getSeconds()}  ${info.baseInfo.name}${i18n(operMapToStr[this._data.logInfo.logType])}`;
	}
}
