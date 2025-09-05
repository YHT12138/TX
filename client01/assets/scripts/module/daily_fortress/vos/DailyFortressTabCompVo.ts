import { DailyFortressChapterLO } from "../../../config/DailyFortressChapterLO";

export class DailyFortressTabCompVo {
	// 当前是星期几
	curDay: number;
	// 是否解锁。true表示解锁
	unlock: boolean;
	// 配置
	cfg: DailyFortressChapterLO;
	// 是否选中
	isSelect: boolean;
	//
	index: number;
}
