import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { RankTypeToKeyName } from "../types/RankEnumType";

const { ccclass } = cc._decorator;

export interface RankDataInfo {
	info: CommonRankItem_GameDef_S2C;
	rankType: number;
	rankSubType?: number;
}

@ccclass
export class RankDataComponent extends ListItemRenderComponent<RankDataInfo> {
	img_dizuo() {
		if (this.data?.info?.rank) {
			if (this.data.info.rank <= 3) {
				return { active: true, source: `ui/activity/newyear2020/ydhd_img_dizuo${this.data.info.rank}` };
			} else {
				return { active: true, source: `ui/pet/phb_img_dizuo` };
			}
		}
		return { active: false };
	}

	lb_rank() {
		let rank = this.data?.info?.rank;
		if (!rank) {
			return { string: i18n("暂无排名") };
		} else {
			return { string: this.data?.info.rank + "" };
		}
	}

	img_rank() {
		// if (this.data?.info?.rank) {
		// 	if (this.data.info.rank <= 3) {
		// 		return { active: true, source: `ui/arena/jjc_icon_pm_${this.data.info.rank}` };
		// 	} else {
		// 		return { active: false };
		// 	}
		// }
		return { active: false };
	}

	model() {
		return { model: "hero_113_01" };
	}

	head() {
		return {
			data: {
				baseInfo: this.data?.info?.playerBaseInfo,
			},
		};
	}

	img_model() {}

	lb_keyAndName() {
		let keyName = i18n(RankTypeToKeyName[this.data?.rankType] || "");
		let key = this.data?.info?.key || 0;
		return { string: `${keyName}:${i18n(key)}` };
	}

	lb_keyName() {
		return { string: i18n(RankTypeToKeyName[this.data?.rankType]|| "") };
	}

	lb_key() {
		return { string: this.data?.info?.key + "" || "0" };
	}

	lb_name() {
		if (this.data.info)
			switch (this.data?.rankType) {
				default:
					return { string: this.data.info.playerBaseInfo?.name || "" };
				case RankingType_Ranking_Enum.RankingTypeGuild:
					return { string: this.data.info.guildBaseInfo?.name || "" };
			}
		else return { string: i18n("虚席以待") };
	}

	onEnable(): void {
	}
}
