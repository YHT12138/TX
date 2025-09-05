import { ServerBossTargetLO } from "../../../config/ServerBossTargetLO";
import { TrialBossTargetLO } from "../../../config/TrialBossTargetLO";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";

export class TrailBossRewardPackItemVo {
	cfg: TrialBossTargetLO | ServerBossTargetLO = undefined;
	index: number = 0;
	module: MODULE_Common_Enum = MODULE_Common_Enum.TrialBoss;
}
