import { UIMgr } from "../../../core/manager/UIMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntranceConfigInterface, OpenInfo } from "../EntranceConfigInterface";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { ChampionView } from "../../champion/ChampionView";
import { SeasonArenaMainView } from "../../season_arena/SeasonArenaMainView";
import { TrialBossMainView } from "../../trial_boss/TrialBossMainView";
import { RankModule } from "../../rank/RankModule";
import { EntranceTimeLO } from "../../../config/EntranceTimeLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { ChampionModule } from "../../champion/ChampionModule";
import { ChampionLO } from "../../../config/ChampionLO";
import { NoticeType } from "../../notice/NoticeType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { CommonEntranceView } from "../CommonEntranceView";
import { DailyFortressMainView } from "../../daily_fortress/DailyFortressMainView";
import { DailyFortressChapterLO } from "../../../config/DailyFortressChapterLO";
import { DailyFortressModule } from "../../daily_fortress/DailyFortressModule";
import { CanyonModule } from "../../canyon/CanyonModule";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { EnumUtils } from "../../../extension/utils/EnumUtils";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { CanyonLO } from "../../../config/CanyonLO";
import { TrialBossMainViewVo } from "../../trial_boss/vos/TrialBossMainViewVo";
import { MineClearanceView } from "../../MineClearance/MineClearanceView";
import { MineFormationView } from "../../MineClearance/MineFormationView";
import { QualifyingMainView } from "../../qualifying/views/QualifyingMainView";
import { MineClearanceModule } from "../../MineClearance/MineClearanceModule";
import { QualifyingModule } from "../../qualifying/QualifyingModule";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { MinePreView } from "../../MineClearance/MinePreView";
import { QualifyingUtils } from "../../qualifying/utils/QualifyingUtils";
import { QualifyingStage } from "../../qualifying/types/QualifyingEnum";
import { AbyssMazeGameStatus_AbyssMaze_Enum } from "../../../proxy/proto/AbyssMazeProto";
import { TowerEntranceView } from "../../profTower/views/TowerEntranceView";
import { HighPVPEntranceView } from "../../higtPVP/HighPVPEntranceView";
import { EliminationArenaModule } from "../../higtPVP/EliminationArenaModule";
import { ConstLO } from "../../../config/ConstLO";
import { HangUpCompetitionLO } from "../../../config/HangUpCompetitionLO";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { TournamentModule } from "../../Tournament/TournamentModule";
import { TournamentStageType, TournamentStageTimeType } from "../../Tournament/TournamentModuleEventType";
import { EndlessTowerView } from "../../endlessTower/EndlessTowerView";
import { EndlessTowerModule } from "../../endlessTower/EndlessTowerModule";
import { EightDEntranceView } from "../../EightDiagram/EightDEntranceView";
import { EightDiagramModule } from "../../EightDiagram/EightDiagramModule";

enum TipColorType {
	YellowTip1,
	YellowTip2,
	Gray,
	Blue,
	Green,
	White
}

const TipColor = {
	[TipColorType.YellowTip1]: 0xe9d39d,
	[TipColorType.YellowTip2]: 0xe9d39d,
	[TipColorType.Gray]: 0x797979,
	[TipColorType.Blue]: 0x3ff6cd,
	[TipColorType.Green]: 0x41FF45,
	[TipColorType.White]: 0xffffff,
};

export class PveEntranceConfig {
	public static ENTRANCE_CONFIG: { [moduleID: number]: EntranceConfigInterface } = {
		[MODULE_Common_Enum.Champion]: {
			playName: "鼓屋敷",
			moduleId: MODULE_Common_Enum.Champion,
			bg: "entrance/ui/wf2_img_fuben1",
			rotat: -3,
			noticeType: NoticeType.TowerEntrance,
			unlockTip: "",
			battleType: [EBattleType_Battle_Enum.EBattleTypeChampion, EBattleType_Battle_Enum.EBattleTypeProfPagoda],
			priority: 1,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Champion, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = unlockInfo.allow ? TipColor[TipColorType.YellowTip1] : TipColor[TipColorType.Gray];
				if (ChampionModule.Ins.championInfo) {
					let curId = ChampionModule.Ins.championInfo.id - 1;
					let curPassCfg = ChampionLO.get(curId);
					openInfo.tip1 = i18n`已通关：${curPassCfg ? curPassCfg.name : "第0层"}`;
					openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

					let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeChampion);
					if (!rankInfo) {
						RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeChampion, undefined, undefined, (info: GetCommonRankR_Ranking_S2C) => { });
					}

					if (rankInfo?.selfRank?.rank) {
						openInfo.tip2 = i18n("排名：") + rankInfo?.selfRank?.rank;
						openInfo.tip2Color = TipColor[TipColorType.Blue];
					} else {
						openInfo.tip2 = i18n("未上榜");
						openInfo.tip2Color = TipColor[TipColorType.Gray];
					}
				} else {
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.close(CommonEntranceView);
				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) {
					UIMgr.Ins.open(TowerEntranceView, UILayerType.FullScreen);
				} else {
					UIMgr.Ins.open(ChampionView, UILayerType.FullScreen);
				}
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Champion)) {
					return true;
				} else {
					return false;
				}
			},
		},
		[MODULE_Common_Enum.SeasonArena]: {
			playName: "竞技赛",
			moduleId: MODULE_Common_Enum.SeasonArena,
			bg: "entrance/ui/wf2_img_fuben2",
			rotat: 3,
			noticeType: NoticeType.ArenaMain,
			battleType: [EBattleType_Battle_Enum.EBattleTypeSeasonArena, EBattleType_Battle_Enum.EBattleTypeServerArena],
			unlockTip: "",
			priority: 1,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

				// if (openInfo.isOpen) {
				// 	let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.SeasonArena).timeConfig);
				// 	entranceTime[0][2] = entranceTime[0][2].sort();
				// 	// 当前时间
				// 	let curDate: Date = new Date(TimerManager.Ins.getServerTime() * 1000);
				// 	let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
				// 	let startDay = entranceTime[0][2][0];
				// 	let finalDay = entranceTime[0][2][entranceTime[0][2].length - 1];

				// 	// 开始时间
				// 	let openDate: Date = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][0][0]}:${entranceTime[0][0][1]}:${entranceTime[0][0][2]}`);

				// 	// 结束时间
				// 	let overDate: Date = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][1][0]}:${entranceTime[0][1][1]}:${entranceTime[0][1][2]}`);

				// 	if (curDay >= startDay && curDay <= finalDay) {
				// 		// 处于在赛季开始日期内
				// 		openDate.setTime(Math.ceil(openDate.getTime() - (curDay - startDay) * 24 * 60 * 60 * 1000));
				// 		overDate.setTime(Math.ceil(overDate.getTime() + (finalDay - curDay) * 24 * 60 * 60 * 1000));

				// 		if (curDate.getTime() >= openDate.getTime() && curDate.getTime() < overDate.getTime()) {
				// 			let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily);
				// 			if (!rankInfo) {
				// 				RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily, undefined, undefined, (info: GetCommonRankR_Ranking_S2C) => {});
				// 			}

				// 			openInfo.isOpen = true;
				// 			openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
				// 			openInfo.nextStageDtPR = "赛季结束：";
				// 			openInfo.nextStageDt = Math.ceil((overDate.getTime() - curDate.getTime()) / 1000);

				// 			if (rankInfo?.selfRank?.rank) {
				// 				openInfo.tip2 = "排名：" + rankInfo?.selfRank?.rank;
				// 				openInfo.tip2Color = TipColor[TipColorType.Blue];
				// 			} else {
				// 				openInfo.tip2 = "未上榜";
				// 				openInfo.tip2Color = TipColor[TipColorType.Gray];
				// 			}
				// 		} else {
				// 			if (curDate.getTime() > overDate.getTime()) {
				// 				// 处于赛季结束，等待下一赛季开始的时间内
				// 				// let openDayLater = 0;
				// 				// if (curDay > finalDay) {
				// 				// 	openDayLater = (7 + startDay) % curDay;
				// 				// } else {
				// 				// 	openDayLater = startDay - curDay;
				// 				// }
				// 				openDate.setTime(Math.ceil(openDate.getTime() - (curDay - startDay) * 24 * 60 * 60 * 1000));
				// 			}

				// 			openInfo.isOpen = false;
				// 			openInfo.tip1Color = TipColor[TipColorType.Gray];
				// 			openInfo.nextStageDtPR = "下赛季开启：";
				// 			openInfo.nextStageDt = Math.ceil((openDate.getTime() - curDate.getTime()) / 1000);
				// 		}
				// 	} else {
				// 		// 处于赛季结束，等待下一赛季开始的时间内
				// 		// let openDayLater = 0;
				// 		// if (curDay > finalDay) {
				// 		// 	openDayLater = (7 + startDay) % curDay;
				// 		// } else {
				// 		// 	openDayLater = startDay - curDay;
				// 		// }
				// 		openDate.setTime(Math.ceil(openDate.getTime() - (curDay - startDay) * 24 * 60 * 60 * 1000));

				// 		openInfo.isOpen = false;
				// 		openInfo.tip1Color = TipColor[TipColorType.Gray];
				// 		openInfo.nextStageDtPR = "下赛季开启：";
				// 		openInfo.nextStageDt = Math.ceil((openDate.getTime() - curDate.getTime()) / 1000);
				// 	}
				// } else {
				// 	openInfo.tip1Color = TipColor[TipColorType.Gray];
				// }

				if (openInfo.isOpen) {
					let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.SeasonArena).timeConfig);
					entranceTime[0][2] = entranceTime[0][2].sort();
					// 当前时间
					let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
					let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
					let startDay = entranceTime[0][2][0];
					let finalDay = entranceTime[0][2][entranceTime[0][2].length - 1];

					// 开始时间
					let openDate: Date = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][0][0]}:${entranceTime[0][0][1]}:${entranceTime[0][0][2]}`);
					openDate.setTime(Math.ceil(openDate.getTime() - (curDay - startDay) * 24 * 60 * 60 * 1000));
					// 结束时间
					let overDate: Date = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][1][0]}:${entranceTime[0][1][1]}:${entranceTime[0][1][2]}`);
					overDate.setTime(Math.ceil(overDate.getTime() + (finalDay - curDay) * 24 * 60 * 60 * 1000));

					let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily);
					if (!rankInfo) {
						RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily, undefined, undefined, (info: GetCommonRankR_Ranking_S2C) => { });
					}

					openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
					openInfo.nextStageDtPR = i18n("赛季结束：");
					openInfo.nextStageDt = Math.ceil((overDate.getTime() - curDate.getTime()) / 1000);

					if (rankInfo?.selfRank?.rank) {
						openInfo.tip2 = i18n("排名：") + rankInfo?.selfRank?.rank;
						openInfo.tip2Color = TipColor[TipColorType.Blue];
					} else {
						openInfo.tip2 = i18n("未上榜");
						openInfo.tip2Color = TipColor[TipColorType.Gray];
					}
				} else {
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.open(SeasonArenaMainView, UILayerType.FullScreen);
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.SeasonArena)) {
					return true;
				} else {
					return false;
				}
			},
		},
		[MODULE_Common_Enum.TrialBoss]: {
			playName: "野外BOSS",
			moduleId: MODULE_Common_Enum.TrialBoss,
			bg: "entrance/ui/wf2_img_fuben3",

			rotat: -3,
			noticeType: NoticeType.trailBoss,
			battleType: [EBattleType_Battle_Enum.EBattleTypeTrialBoss, EBattleType_Battle_Enum.EBattleTypeServerBoss],
			unlockTip: "",
			priority: 1,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TrialBoss, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

				// // 根据开始结束时间更新信息
				// if (openInfo.isOpen) {
				// 	let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.TrialBoss).timeConfig);
				// 	entranceTime[0][2] = entranceTime[0][2].sort();
				// 	// 当前、开始、结束时间
				// 	let curDate: Date = new Date(TimerManager.Ins.getServerTime() * 1000);
				// 	let openDate: Date = null;
				// 	let overDate: Date = null;

				// 	let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
				// 	if (entranceTime[0][2].indexOf(curDay) > -1) {
				// 		overDate = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][1][0]}:${entranceTime[0][1][1]}:${entranceTime[0][1][2]}`);
				// 		openDate = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][0][0]}:${entranceTime[0][0][1]}:${entranceTime[0][0][2]}`);

				// 		// 设置未开启的提示信息
				// 		let lockTip = function (openInfoTmp: OpenInfo, nextStageDtPR: string, nextStageDt: number) {
				// 			openInfoTmp.isOpen = false;
				// 			openInfoTmp.tip1Color = TipColor[TipColorType.Gray];
				// 			openInfoTmp.nextStageDtPR = nextStageDtPR;
				// 			openInfoTmp.nextStageDt = nextStageDt;
				// 		};

				// 		if (curDate.getTime() > overDate.getTime()) {
				// 			// 找到下一次开启的那天
				// 			let nextOpenDay = 1;
				// 			if (curDay >= entranceTime[0][2][entranceTime[0][2].length - 1]) {
				// 				nextOpenDay = entranceTime[0][2][0];
				// 			} else {
				// 				for (let i = 0, len = entranceTime[0][2].length; i < len; i++) {
				// 					if (entranceTime[0][2][i] > curDay) {
				// 						nextOpenDay = entranceTime[0][2][i];
				// 						break;
				// 					}
				// 				}
				// 			}

				// 			openDate.setTime(openDate.getTime() + (nextOpenDay - curDay) * 60 * 60 * 1000);
				// 			lockTip(openInfo, "开启倒计时：", Math.ceil((openDate.getTime() - curDate.getTime()) / 1000));
				// 		} else if (curDate.getTime() < openDate.getTime()) {
				// 			lockTip(openInfo, "开启倒计时：", Math.ceil((openDate.getTime() - curDate.getTime()) / 1000));
				// 		} else {
				// 			let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt);
				// 			if (!rankInfo) {
				// 				RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt, RankingSubType_Ranking_Enum.Zero, 60, (info: GetCommonRankR_Ranking_S2C) => {});
				// 			}

				// 			openInfo.isOpen = true;
				// 			openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
				// 			openInfo.nextStageDtPR = "今日倒计时：";
				// 			openInfo.nextStageDt = Math.ceil((overDate.getTime() - curDate.getTime()) / 1000);
				// 			if (rankInfo?.selfRank?.rank) {
				// 				openInfo.tip2 = "排名：" + rankInfo?.selfRank?.rank;
				// 				openInfo.tip2Color = TipColor[TipColorType.Blue];
				// 			} else {
				// 				openInfo.tip2 = "未上榜";
				// 				openInfo.tip2Color = TipColor[TipColorType.Gray];
				// 			}
				// 		}
				// 	} else {
				// 		// 找到下一次开启的那天
				// 		let nextOpenDay = 1;
				// 		if (curDay >= entranceTime[0][2][entranceTime[0][2].length - 1]) {
				// 			nextOpenDay = entranceTime[0][2][0];
				// 		} else {
				// 			for (let i = 0, len = entranceTime[0][2].length; i < len; i++) {
				// 				if (entranceTime[0][2][i] > curDay) {
				// 					nextOpenDay = entranceTime[0][2][i];
				// 					break;
				// 				}
				// 			}
				// 		}

				// 		openDate = new Date(`${curDate.toLocaleDateString()} ${entranceTime[0][0][0]}:${entranceTime[0][0][1]}:${entranceTime[0][0][2]}`);

				// 		openInfo.isOpen = false;
				// 		openInfo.tip1 = `${TimerManager.Ins.num2week[nextOpenDay]} ${openDate.toLocaleTimeString()}开启`;
				// 		openInfo.tip1Color = TipColor[TipColorType.Gray];
				// 	}
				// } else {
				// 	openInfo.tip1Color = TipColor[TipColorType.Gray];
				// }

				if (openInfo.isOpen) {
					openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
					openInfo.nextStageDtPR = i18n("今日倒计时：");
					openInfo.nextStageDt = TimerManager.Ins.getLeftTime([24, 0, 0]);

					let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt);
					if (!rankInfo) {
						RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt, RankingSubType_Ranking_Enum.Zero, 60, (info: GetCommonRankR_Ranking_S2C) => { });
					}
					if (rankInfo?.selfRank?.rank) {
						openInfo.tip2 = i18n("排名：") + rankInfo?.selfRank?.rank;
						openInfo.tip2Color = TipColor[TipColorType.Blue];
					} else {
						openInfo.tip2 = i18n("未上榜");
						openInfo.tip2Color = TipColor[TipColorType.Gray];
					}
				} else {
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.close(CommonEntranceView);
				let vo: TrialBossMainViewVo = new TrialBossMainViewVo();
				vo.module = MODULE_Common_Enum.TrialBoss;
				UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);

				let aaa = EnumUtils.getDic(GuildWarStatus_Guild_Enum);
				console.log(aaa);
			},
			isBlock: () => {
				return false;
			},
		},
		[MODULE_Common_Enum.DailyFortress]: {
			playName: "柱的试炼",
			moduleId: MODULE_Common_Enum.DailyFortress,
			bg: "entrance/ui/wf2_img_fuben4",

			rotat: 1,
			noticeType: NoticeType.DailyFortress,
			battleType: EBattleType_Battle_Enum.EBattleTypeDailyFortress,
			unlockTip: "",
			priority: 2,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.DailyFortress, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
				openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

				if (unlockInfo.allow) {
					// 当前时间
					let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
					let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();

					for (let i = 0, len = DailyFortressChapterLO.store.length; i < len; i++) {
						let cfgTmp = DailyFortressChapterLO.store.getValueByIndex(i);
						if (cfgTmp.weekNumL.indexOf(curDay) != -1) {
							openInfo.isOpen = true;
							break;
						}
					}

					if (openInfo.isOpen) {
						openInfo.nextStageDtPR = i18n("重置倒计时:");
						openInfo.nextStageDt = TimerManager.Ins.getLeftTime([24, 0, 0]);
						openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

						openInfo.tip2Color = TipColor[TipColorType.Blue];
						openInfo.tip2 = i18n`可挑战次数:${DailyFortressModule.Ins.cTimes}`;
					} else {
						openInfo.isOpen = unlockInfo.allow;
						openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
						openInfo.tip1Color = TipColor[TipColorType.Gray];
					}
				} else {
					openInfo.isOpen = unlockInfo.allow;
					openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.close(CommonEntranceView);
				UIMgr.Ins.open(DailyFortressMainView, UILayerType.FullScreen);
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.DailyFortress)) {
					return true;
				}

				return false;
			},
		},
		[MODULE_Common_Enum.Canyon]: {
			playName: "无限列车",
			moduleId: MODULE_Common_Enum.Canyon,
			bg: "entrance/ui/wf2_img_fuben5",

			rotat: -2,
			noticeType: NoticeType.Canyon,
			battleType: EBattleType_Battle_Enum.EBattleTypeCanyon,
			unlockTip: "",
			priority: 2,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Canyon, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
				openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

				// [
				// 	[
				// 		[0, 0, 0],
				// 		[23, 59, 59],
				// 		[1, 2],
				// 	],
				// 	[
				// 		[0, 0, 0],
				// 		[23, 59, 59],
				// 		[3, 4],
				// 	],
				// 	[
				// 		[0, 0, 0],
				// 		[23, 59, 59],
				// 		[5, 6],
				// 	],
				// ];

				if (unlockInfo.allow) {
					// 当前时间
					let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);

					let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();

					if (curDay == 7) {
						openInfo.isOpen = false;
						openInfo.isForceOpen = true;
						openInfo.tip1Color = TipColor[TipColorType.Gray];
						openInfo.nextStageDtPR = i18n("距离开启还剩：");
						openInfo.nextStageDt = TimerManager.Ins.getLeftTime([24, 0, 0]);

						openInfo.tip2Color = TipColor[TipColorType.Blue];
						openInfo.tip2 = i18n`周一~周六开启`;
					} else {
						// openInfo.nextStageDtPR = "赛季结束：";
						// openInfo.nextStageDt = (6 - curDay) * 24 * 60 * 60 * 1000 + TimerManager.Ins.getLeftTime([24, 0, 0]);
						let curStage = 1;
						let stageLen = CanyonLO.store.length;
						if (CanyonModule.Ins?.stageInfo?.stageId) {
							curStage = CanyonModule.Ins.stageInfo.stageId > stageLen ? stageLen : CanyonModule.Ins.stageInfo.stageId;
						}
						openInfo.tip1 = i18n`当前第${curStage}波`;
						openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

						openInfo.tip2Color = TipColor[TipColorType.Blue];
						openInfo.tip2 = i18n`周一~周六开启`;
					}
				} else {
					openInfo.isOpen = unlockInfo.allow;
					openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Canyon);
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Canyon)) {
					return true;
				}

				return false;
			},
		},
		[MODULE_Common_Enum.AbyssMaze]: {
			playName: "怯之鬼",
			moduleId: MODULE_Common_Enum.AbyssMaze,
			bg: "entrance/ui/wf2_img_fuben7",

			rotat: 2,
			noticeType: NoticeType.AbyssMaze,
			battleType: EBattleType_Battle_Enum.EBattleTypeAbyssMaze,
			unlockTip: "",
			priority: 6,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.AbyssMaze, false);
				openInfo.isOpen = unlockInfo.allow;

				if (unlockInfo.allow) {
					let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
					let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
					let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
					let str_day = {
						1: i18n('周1'),
						2: i18n('周2'),
						3: i18n('周3'),
						4: i18n('周4'),
						5: i18n('周5'),
						6: i18n('周6'),
						7: i18n('周日'),
					}
					let timeIndex = undefined
					let dayArr = []
					let showTips1 = ''
					for (let i = 0; i < timeInf.length; i++) {
						let config = timeInf[i]
						if (config[2].includes(curDay)) {
							timeIndex = i
						}
						dayArr = dayArr.concat(config[2])
					}
					if (timeInf.length == 1) {
						//只有一个时间段
						let a = timeInf[0][2]
						showTips1 = `${str_day[a[0]]}~${str_day[a[1]]}`
					}
					else if (timeInf.length >= 2) {
						timeInf.forEach((value, index) => {
							let start = value[2][0]
							let end = value[2][value[2].length - 1]
							let vaStr = str_day[start] + '~' + str_day[end]
							if (index != timeInf.length - 1) vaStr += '/'
							showTips1 += vaStr
						})
					}
					let leftTime = TimerManager.Ins.getLeftTime([24, 0, 0]);
					if (timeIndex != undefined) {
						let curConfig = timeInf[timeIndex]
						let endDay = curConfig[2][curConfig[2].length - 1]
						//整天剩余
						let haveDay = endDay - curDay
						let allTime = leftTime + (haveDay) * 24 * 60 * 60
						openInfo.tipsPreStr = i18n('本期结束:')
						openInfo.tips2Dt = allTime
					}
					else {
						openInfo.isOpen = false
						openInfo.forceShowTips2 = true
						openInfo.tipsPreStr = i18n('下期开启:')
						let useDay = curDay
						let passDay = 0
						for (let j = 1; j < 7; j++) {
							useDay = curDay + j
							passDay = j
							if (useDay > 7) useDay = 1
							if (dayArr.includes(useDay)) break
						}
						for (let i = 0; i < timeInf.length; i++) {
							let config = timeInf[i]
							if (config[2].includes(useDay)) {
								timeIndex = i
								break
							}
						}
						//let targetDay = timeInf[timeIndex][2][0]
						let allTime = leftTime + (passDay - 1) * 24 * 60 * 60
						openInfo.tips2Dt = allTime
					}
					openInfo.tip1 = i18n`${showTips1}`;
					openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
					openInfo.tip2Color = TipColor[TipColorType.Blue];
				} else {
					openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}
				return openInfo;
			},
			clickFun: () => {
				let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
				let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
				let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
				let timeIndex = undefined
				for (let i = 0; i < timeInf.length; i++) {
					let config = timeInf[i]
					if (config[2].includes(curDay)) {
						timeIndex = i
					}
				}
				if (timeIndex == undefined) {
					PopMgr.Ins.show('暂未开启')
					return
				}
				if (!MineClearanceModule.Ins.getModuleData()) {
					return

				}
				let status = MineClearanceModule.Ins.getModuleData().status
				if (status == AbyssMazeGameStatus_AbyssMaze_Enum.Zero) {
					UIMgr.Ins.open(MinePreView, UILayerType.FullScreen);
				}
				else if (status == AbyssMazeGameStatus_AbyssMaze_Enum.Gaming || status == AbyssMazeGameStatus_AbyssMaze_Enum.End) {
					UIMgr.Ins.open(MineClearanceView, UILayerType.FullScreen);

				}
			},
			isBlock: () => {
				return SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.AbyssMaze)
			},
		},
		[MODULE_Common_Enum.Qualifying]: {
			playName: "排位赛",
			moduleId: MODULE_Common_Enum.Qualifying,
			bg: "entrance/ui/wf2_img_fuben6",
			rotat: -3,
			noticeType: NoticeType.Qualifying,
			unlockTip: "",
			battleType: EBattleType_Battle_Enum.EBattleTypeQualifying,
			priority: 7,
			getOpenInfo: () => {
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Qualifying, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = unlockInfo.allow ? TipColor[TipColorType.YellowTip1] : TipColor[TipColorType.Gray];
				if (openInfo.isOpen) {
					let qualifyingOpenInfo = QualifyingUtils.getQualifyingOpenInfo();
					if (qualifyingOpenInfo.stage == QualifyingStage.Unopen) {
						openInfo.isOpen = false;
						openInfo.tip1 = `${TimerManager.Ins.getFormatBySecond5(qualifyingOpenInfo.initTime)}开启`;
					} else {

						if (qualifyingOpenInfo.stage == QualifyingStage.Open) {
							openInfo.nextStageDtPR = i18n("赛季结束：");
							openInfo.nextStageDt = qualifyingOpenInfo.leftEndTime;

							// let rank = QualifyingModule.Ins.info?.cRank ?? 0;
							// if (rank) {
							// 	openInfo.tip2 = `排名：${rank}`;
							// 	openInfo.tip2Color = TipColor[TipColorType.Blue];
							// } else {
							// 	openInfo.tip2 = "未上榜";
							// 	openInfo.tip2Color = TipColor[TipColorType.Gray];
							// }

							let canBattleTime = QualifyingModule.Ins.info?.cBattleTimes ?? 0;
							openInfo.tip2 = i18n`可挑战次数:${canBattleTime}`;
							openInfo.tip2Color = TipColor[TipColorType.Blue];
						} else {
							openInfo.isOpen = false;
							openInfo.nextStageDtPR = i18n("赛季开始：");
							openInfo.nextStageDt = qualifyingOpenInfo.leftNextOpenTime;
						}
					}
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.open(QualifyingMainView, UILayerType.FullScreen);
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Qualifying)) {
					return true;
				} else {
					return !QualifyingModule.Ins.isShowEntrance;
				}
			},
		},
		[MODULE_Common_Enum.EliminationArena]: {
			playName: "最强鬼杀",
			moduleId: MODULE_Common_Enum.EliminationArena,
			bg: "entrance/ui/wf2_img_fuben8",
			rotat: 3,
			noticeType: NoticeType.PVPEntranceRed,
			unlockTip: "",
			battleType: EBattleType_Battle_Enum.EBattleTypeEliminationArena,
			priority: 8,
			getOpenInfo: () => {
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EliminationArena, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = unlockInfo.allow ? TipColor[TipColorType.YellowTip1] : TipColor[TipColorType.Gray];
				let pvpOpenTime = EliminationArenaModule.Ins.getPVPOpenTime()
				if (openInfo.isOpen && pvpOpenTime) {
					let curTime = TimerManager.Ins.getServerTime(false);
					let passTime = curTime - pvpOpenTime
					if (passTime > 0 && passTime < (7 * 24 * 60 * 60)) {
						//正式开始
						openInfo.nextStageDtPR = i18n('赛季结束:')
						openInfo.tip2Color = TipColor[TipColorType.Blue];
						openInfo.tip2 = EliminationArenaModule.Ins.getPVPStageNameByConst()
						openInfo.nextStageDt = (7 * 24 * 60 * 60) - (curTime - pvpOpenTime)
					}
					else {
						openInfo.tip2 = i18n('跨服选拔赛')
						openInfo.tip2Color = TipColor[TipColorType.Blue];
						openInfo.nextStageDtPR = i18n('选拔赛:')
						openInfo.nextStageDt = pvpOpenTime - curTime
					}

				}
				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.open(HighPVPEntranceView, UILayerType.FullScreen);
			},
			isBlock: () => {
				return (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.EliminationArena))
			},
			isTest: true
		},

		[MODULE_Common_Enum.HangUpCompetition]: {
			playName: "巅峰赛",
			moduleId: MODULE_Common_Enum.HangUpCompetition,
			bg: "entrance/ui/wf2_img_fuben9",
			rotat: -3,
			noticeType: NoticeType.Tournament,
			unlockTip: "",
			battleType: EBattleType_Battle_Enum.EBattleTypeHangUpCompetition,
			priority: 9,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
				openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

				if (unlockInfo.allow) {
					let consts = ConstLO.get("HangUpCompetitionFirstStartTime");
					if (consts) {
						let value = consts.constValue;
						//标准比赛开始时间
						let Tournamnet_BeginTime = new Date(Number(value) * 1000);
						let serverTime = new Date(TimerManager.Ins.getServerTime(false) * 1000);
						if (serverTime < Tournamnet_BeginTime) {
							//比赛还没开始，特殊处理
							openInfo.nextStageDtPR = i18n("报名开始倒计时：");
							openInfo.nextStageDt = (Tournamnet_BeginTime.getTime() - serverTime.getTime()) / 1000;
							openInfo.tip2Color = TipColor[TipColorType.Green];
							openInfo.tip2 = "";
							return openInfo;
						}
					}

					//当前阶段
					let cur_stage = TournamentModule.Ins.GetTournamentStage();
					switch (cur_stage) {
						case TournamentStageType.signUpStage:
							let curDate1 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
							let signUpEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.signUp_EndTime);
							openInfo.nextStageDtPR = i18n("报名时间：");
							openInfo.nextStageDt = (signUpEndTime.getTime() - curDate1.getTime()) / 1000;
							openInfo.tip2Color = TipColor[TipColorType.Green];
							openInfo.tip2 = TournamentModule.Ins.SignUpStage ? i18n`已报名` : i18n`未报名`;
							break;
						case TournamentStageType.readyStage:
							let curDate2 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
							let matchBeginTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchBeginTime);
							openInfo.nextStageDtPR = i18n("开始倒计时：");
							openInfo.nextStageDt = (matchBeginTime.getTime() - curDate2.getTime()) / 1000;
							openInfo.tip2Color = TipColor[TipColorType.Green];
							openInfo.tip2 = TournamentModule.Ins.SignUpStage ? i18n`已报名` : i18n`未报名`;
							break;
						case TournamentStageType.matchStage:
							let curDate3 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
							let matchEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);
							openInfo.nextStageDtPR = i18n("结束倒计时：");
							openInfo.nextStageDt = (matchEndTime.getTime() - curDate3.getTime()) / 1000;
							openInfo.tip1Color = TipColor[TipColorType.YellowTip1];
							openInfo.tip2Color = TipColor[TipColorType.Green];
							let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
							//@ts-ignore
							if (isFail && isFail.isMatchingFail) {
								//比赛阶段匹配失败了，无法参加比赛
								openInfo.tip2 = i18n`无法参赛`;
							} else {
								//当前关卡
								let curPass = 1;
								let stageLen = HangUpCompetitionLO.store.length;
								if (TournamentModule.Ins?.challengeInfo?.sectionId) {
									curPass = TournamentModule.Ins.challengeInfo.sectionId > stageLen ? stageLen : TournamentModule.Ins.challengeInfo.sectionId;
								}
								openInfo.tip2 = TournamentModule.Ins.SignUpStage ? i18n`当前第${curPass}关` : i18n`未报名`;
							}


							break;
						case TournamentStageType.endStage:
							let curDate4 = new Date(TimerManager.Ins.getServerTime(false) * 1000);
							let nextSignUpTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.nextSignUpTime);
							openInfo.nextStageDtPR = i18n("报名倒计时：");
							openInfo.nextStageDt = (nextSignUpTime.getTime() - curDate4.getTime()) / 1000;
							openInfo.tip2Color = TipColor[TipColorType.Green];
							//openInfo.tip2 = TournamentModule.Ins.SignUpStage ? i18n`已报名` : i18n`未报名`;
							openInfo.tip2 = i18n`已结束`;
							break;
					}

				} else {
					openInfo.isOpen = unlockInfo.allow;
					openInfo.tip1 = unlockInfo?.ext?.tips ?? "---";
					openInfo.tip2 = "";
					openInfo.tip1Color = TipColor[TipColorType.White];
				}

				return openInfo;
			},
			clickFun: () => {
				JumpMgr.Ins.jumpTo(MODULE_Common_Enum.HangUpCompetition);
			},
			isBlock: () => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.HangUpCompetition)) {
					return true;
				}
				else {
					return false;
				}
			},
		},


		[MODULE_Common_Enum.EndlessTower]: {
			playName: "蜘蛛山",
			moduleId: MODULE_Common_Enum.EndlessTower,
			bg: "entrance/ui/wf2_img_fuben10",
			rotat: -3,
			noticeType: NoticeType.EndlessTowerEntrance,
			unlockTip: "",
			battleType: EBattleType_Battle_Enum.EBattleTypeEndlessTower,
			priority: 8,
			getOpenInfo: () => {
				// 初始化信息
				let openInfo: OpenInfo = { isOpen: false };
				let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EndlessTower, false);
				openInfo.isOpen = unlockInfo.allow;
				openInfo.tip1 = unlockInfo.ext.tips;
				openInfo.tip1Color = unlockInfo.allow ? TipColor[TipColorType.YellowTip1] : TipColor[TipColorType.Gray];
				if (EndlessTowerModule.Ins.challengeInfo) {
					let curId = EndlessTowerModule.Ins.challengeInfo?.level ?? 0
					openInfo.tip1 = i18n`已通关：第${curId}层`;
					openInfo.tip1Color = TipColor[TipColorType.YellowTip1];

					let rankInfo: GetCommonRankR_Ranking_S2C = RankModule.Ins.getLocalRankList(RankingType_Ranking_Enum.RankingTypeEndlessTower);
					if (!rankInfo) {
						RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeEndlessTower, undefined, undefined, undefined);
					}

					if (rankInfo?.selfRank?.rank) {
						openInfo.tip2 = i18n("排名：") + rankInfo?.selfRank?.rank;
						openInfo.tip2Color = TipColor[TipColorType.Blue];
					} else {
						openInfo.tip2 = i18n("未上榜");
						openInfo.tip2Color = TipColor[TipColorType.Gray];
					}
				} else {
					openInfo.tip1Color = TipColor[TipColorType.Gray];
				}

				return openInfo;
			},
			clickFun: () => {
				UIMgr.Ins.open(EndlessTowerView, UILayerType.FullScreen);
			},
			isBlock: () => {
				return (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.EndlessTower))
			},
		},


		// 2024年7月5日 后端暂无此功能 先屏蔽掉
		// [MODULE_Common_Enum.EightDiagram]: {
		// 	playName: "地心历险",
		// 	moduleId: MODULE_Common_Enum.EightDiagram,
		// 	bg: "entrance/ui/wf2_img_fuben11",
		// 	rotat: -3,
		// 	noticeType: NoticeType.EightDEntrance,
		// 	unlockTip: "",
		// 	// battleType: EBattleType_Battle_Enum.EBattleTypeEndlessTower,
		// 	priority: 8,
		// 	getOpenInfo: () => {
		// 		// 初始化信息
		// 		let openInfo: OpenInfo = { isOpen: false };
		// 		let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EightDiagram, false);
		// 		openInfo.isOpen = unlockInfo.allow;
		// 		openInfo.tip1 = unlockInfo.ext.tips;
		// 		openInfo.tip1Color = unlockInfo.allow ? TipColor[TipColorType.YellowTip1] : TipColor[TipColorType.Gray];
		// 		let mainInfo = EightDiagramModule.Ins.mainData;
		// 		let level = 1
		// 		if (mainInfo?.chapterInfo?.chapterCode) {
		// 			level = mainInfo.chapterInfo.chapterCode;
		// 		}
		// 		openInfo.tip1 = `当前关卡:第${level}关`;
		// 		openInfo.tips2DtMax = 24 * 60 * 60;
		// 		let maxC = ConstLO.get("EightDiagramHangUpLimit");
		// 		if (maxC && maxC.constValue) {
		// 			openInfo.tips2DtMax = JSON.parse(maxC.constValue);
		// 		}
		// 		if (mainInfo?.lGetDt) {
		// 			let cur = TimerManager.Ins.getServerTime(false);
		// 			openInfo.tips2DtType2 = cur - mainInfo.lGetDt;
		// 		}
		// 		else {
		// 			openInfo.tips2DtType2 = 0;
		// 		}
		// 		openInfo.tip2Color = TipColor[TipColorType.Blue];

		// 		openInfo.tipsPreStr = '挂机时长:'
		// 		return openInfo;
		// 	},
		// 	clickFun: () => {
		// 		UIMgr.Ins.open(EightDEntranceView, UILayerType.View);
		// 	},
		// 	isBlock: () => {
		// 		return (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.EightDiagram))
		// 	},
		// },

	};
}
