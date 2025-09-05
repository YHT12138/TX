import { GuildAvatarLO } from "../../../config/GuildAvatarLO";
import { GuildIconLO } from "../../../config/GuildIconLO";

export class GuildAvatarSelectItemVo {
	index: number;
	guildIconCfg: GuildIconLO;
	guildAvatarCfg: GuildAvatarLO;
	isSelected: boolean;
}
