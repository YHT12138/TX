import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GuildAvatarSelectItemVo } from "../vos/GuildAvatarSelectItemVo";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GuildModuleEventType } from "../types/GuildModuleEventType";
import { GuildModule } from "../GuildModule";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildAvatarSelectItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	cur_avatar_bg: GameSprite = undefined;

	@property(GameSprite)
	cur_avatar: GameSprite = undefined;

	@property(cc.Node)
	select_img: cc.Node = undefined;

	@property(cc.Label)
	cur_guild_name: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildAvatarSelectItemVo;
	public get data(): GuildAvatarSelectItemVo {
		return this._data;
	}
	public set data(data: GuildAvatarSelectItemVo) {
		this._data = data;
		this._dirty = true;
	}

	public set select(select: boolean) {
		if (this._data && this.select_img) {
			this._data.isSelected = select;
			this.select_img.opacity = select ? 255 : 0;
		}
	}
	public get select() {
		return this._data?.isSelected;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.cur_avatar.node.opacity = 0;
			this.cur_avatar_bg.node.opacity = 0;

			if (this._data.guildAvatarCfg) {
				this.cur_avatar.node.opacity = 255;
				this.cur_avatar.source = `guild/ui/guild/${this._data.guildAvatarCfg.avatar}`;
				this.cur_guild_name.string = this._data.guildAvatarCfg.avatar_name;
			} else {
				this.cur_avatar_bg.node.opacity = 255;
				this.cur_avatar_bg.source = `guild/ui/guild/${this._data.guildIconCfg.icon}`;
				this.cur_guild_name.string = this._data.guildIconCfg.icon_name;
			}

			this.select = this._data.isSelected;
		}
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	private _onClick() {
		if (this._data.isSelected) {
			return;
		}

		this.select = true;

		if (this._data.guildAvatarCfg) {
			GuildModule.Ins.dispatchEvent(GuildModuleEventType.SelectGuildAvatar, this._data);
		} else {
			GuildModule.Ins.dispatchEvent(GuildModuleEventType.SelectGuildAvatarBg, this._data);
		}
	}
}
