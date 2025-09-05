import { DailyFortressChapterLO } from "../../../config/DailyFortressChapterLO";
import { DailyFortressStageLO } from "../../../config/DailyFortressStageLO";

export class DailyFortressStageCompVo {
	// 配置
	stageCfg: DailyFortressStageLO;
	chapterCfg: DailyFortressChapterLO;
	// 配置缩影
	index: number;
	// 是否通关
	isPass: boolean;
	// 是否解锁。true表示解锁
	unlock: boolean;
	// 是否推荐
	recommend: boolean;
}
