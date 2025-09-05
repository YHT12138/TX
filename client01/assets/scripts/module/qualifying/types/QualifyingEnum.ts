export enum PromotionState {
    /**等待战斗 */
    WaitBattle = 0,
    /**胜利 */
    Succ = 1,
    /**失败 */
    Fail = 2,
}

export type QualifyingRecordKeyStr = {
	oldGrade: number;
	newGrade: number;
	// oldRank: number;
	// newRank: number;
	oldLevel: number;
	newLevel: number;
};

export type QualifyingOpenInfo = {
	stage: QualifyingStage,
    initTime: number,
    leftEndTime?: number,
    leftNextOpenTime?: number,
};

export enum QualifyingStage {
    /**未开启 */
    Unopen = 0,
    /**已开启 */
    Open = 1,
    /**等待开启 */
    WaitOpen = 2,
}

export const QualifyingBlockArrestTips = '排位赛内无法抓捕仆从';