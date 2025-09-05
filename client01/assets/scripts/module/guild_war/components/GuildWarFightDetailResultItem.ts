import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GuildModule } from "../../guild/GuildModule";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarFightDetailResultItemVo } from "../vos/GuildWarFightDetailResultItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildWarFightDetailResultItem extends BaseComponent {
	@property(GameSprite)
	private avatar_bg_l: GameSprite = undefined;
	@property(GameSprite)
	private avatar_l: GameSprite = undefined;
	@property(GameSprite)
	private avatar_bg_r: GameSprite = undefined;
	@property(GameSprite)
	private avatar_r: GameSprite = undefined;
	@property(cc.Node)
	private wenhao_img: cc.Node = undefined;
	@property(cc.Label)
	private guild_name_l: cc.Label = undefined;
	@property(cc.Label)
	private guild_name_r: cc.Label = undefined;
	@property(cc.Label)
	private result_lb: cc.Label = undefined;
	@property(cc.RichText)
	private result_desc_lb: cc.RichText = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildWarFightDetailResultItemVo;
	public get data(): GuildWarFightDetailResultItemVo {
		return this._data;
	}
	public set data(data: GuildWarFightDetailResultItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() {}

	onEnable() {}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let leftGuild = GuildWarModule.Ins.getGuildInfo(this._data.leftGuildId);
			let rightGuild = GuildWarModule.Ins.getGuildInfo(this._data.rightGuildId);

			this.avatar_bg_l.source = `guild/ui/guild/${leftGuild?.icon || ""}`;
			this.avatar_l.source = `guild/ui/guild/${leftGuild?.avatar || ""}`;

			this.guild_name_l.string = leftGuild?.name || "";
			this.guild_name_r.string = rightGuild?.name || i18n("轮空");

			this.result_lb.string = "";
			this.result_desc_lb.string = "";

			let routeNameMap = [i18n("上路"), i18n("中路"), i18n("下路")];
			let routeName = routeNameMap[this._data.recordInfo.index - 1];

			if (rightGuild) {
				this.wenhao_img.opacity = 0;

				switch (this._data.recordInfo.result) {
					case EBattleResult_Battle_Enum.EBattleResultWin: {
						this.result_lb.string = i18n`${routeName}获胜`;
						this.result_desc_lb.string = i18n`<outline color=#000000 width=2><color=#55D5FF><color=#fff261>${rightGuild.name}</color>${routeName}已无存活玩家\n<color=#fff261>${leftGuild.name}</color>${routeName}获得了胜利</color></outline>`;
						break;
					}
					case EBattleResult_Battle_Enum.EBattleResultLose: {
						this.result_lb.string = i18n`${routeName}失败`;
						this.result_desc_lb.string = i18n`<outline color=#000000 width=2><color=#55D5FF><color=#fff261>${leftGuild.name}</color>${routeName}已无存活玩家\n<color=#fff261>${rightGuild.name}</color>${routeName}获得了胜利</color></outline>`;
						break;
					}
					case EBattleResult_Battle_Enum.EBattleResultDraw: {
						this.result_lb.string = i18n`${routeName}平局`;
						this.result_desc_lb.string = i18n`<outline color=#000000 width=2><color=#55D5FF>双方蝶屋已无存活玩家</color></outline>`;
						break;
					}
				}

				this.avatar_bg_r.source = `guild/ui/guild/${rightGuild?.icon || ""}`;
				this.avatar_r.source = `guild/ui/guild/${rightGuild?.avatar || ""}`;
			} else {
				this.wenhao_img.opacity = 255;

				this.avatar_bg_r.source = "";
				this.avatar_r.source = "";

				this.result_lb.string = i18n`${routeName}平局`;
				this.result_desc_lb.string = i18n`<outline color=#000000 width=2><color=#55D5FF>本轮轮空，</color><color=#fff261>${leftGuild.name}</color><color=#55D5FF>蝶屋获得胜利</color></outline>`;
			}
		}
	}

	onDisable() {}
}
