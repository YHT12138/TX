import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { SkillBTDataLoader } from "../../../core/behavior_tree/SkillBTDataLoader";
import { List } from "../../../extension/basecore/List";
import { BattleResTypes } from "../types/BattleResTypes";
import { BattleRuntimeData } from "../vos/BattleRuntimeData";
import { BattleVo } from "../vos/BattleVo";
import { BattleResVo } from "../vos/res/BattleResVo";
import { BattleLog } from "./BattleLog";

/**
 * 
 * chenxia
 * @export
 * @class BattleResUtils
 */
export class BattleResUtils
{
	/* 预加载资源 */
	public static preloadResource(runtime: BattleRuntimeData, battleVO: BattleVo) {
		// runtime.addLoadingAsset("ui/battle/bg/common_bg_zdbj_1");
		if (battleVO) {
			let mark = {};
			let findRes = function (resVo: List<BattleResVo>) {
				if (resVo) {
					for (let i = 0; i < resVo.length; i++) {
						let res = resVo.get(i);
						if (res.resType == BattleResTypes.Skill) {
							let cfg = SkillBaseLO.get(res.skillId);
							if (cfg && cfg.conduct && !mark[cfg.conduct]) {
								let list = SkillBTDataLoader.Ins.getResList(cfg.conduct.toString());
								for (let i = 0; i < list.length; i++) {
									if (list[i]) {
										let path = list[i];
										// runtime.addLoadingAsset(path);
									}
								}
								mark[cfg.conduct] = true;
							}
						}
					}
				}
			};
			if(battleVO.rounds && battleVO.rounds.length > 0){
				for (let i = 0; i < battleVO.rounds.length; i++) {
					let round = battleVO.rounds[i];
					findRes(round.beforeBattleRes);
					findRes(round.roundRes);
					findRes(round.afterBattleRes);
				}
			}
			//算一下英雄数量

			let heroNum = 0;
			for (let i = 0; i < battleVO.teams.length; i++) {
				let teaminfo = battleVO.teams[i];
				heroNum += teaminfo.entities.length;
			}
			runtime.heroNum = heroNum;
		}
	}
}