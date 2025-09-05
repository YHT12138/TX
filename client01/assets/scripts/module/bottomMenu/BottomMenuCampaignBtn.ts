import { UIMgr } from "../../core/manager/UIMgr";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleMgr } from "../battle/BattleMgr";
import { CanyonMainView } from "../canyon/CanyonMainView";
import { ChampionView } from "../champion/ChampionView";
import { DailyFortressMainView } from "../daily_fortress/DailyFortressMainView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { ProfTowerView } from "../profTower/ProfTowerView";
import { TowerEntranceView } from "../profTower/views/TowerEntranceView";
import { QualifyingMainView } from "../qualifying/views/QualifyingMainView";
import { SeasonArenaMainView } from "../season_arena/SeasonArenaMainView";
import { TrialBossMainView } from "../trial_boss/TrialBossMainView";
import { BottomMenuBaseSubBtn } from "./BottomMenuBaseSubBtn";
import { BottomMenuViewEventType } from "./types/BottomMenuViewEventType";

/**
 * @description:
 * @author: Zeros
 */
export class BottomMenuCampaignBtn extends BottomMenuBaseSubBtn {
	private moduleMap: { [moduleId: number]: { battleType: EBattleType_Battle_Enum; viewClazz: any } } = {
		[MODULE_Common_Enum.Champion]: { battleType: EBattleType_Battle_Enum.EBattleTypeChampion, viewClazz: ChampionView },
		[MODULE_Common_Enum.SeasonArena]: { battleType: EBattleType_Battle_Enum.EBattleTypeArena, viewClazz: SeasonArenaMainView },
		[MODULE_Common_Enum.TrialBoss]: { battleType: EBattleType_Battle_Enum.EBattleTypeTrialBoss, viewClazz: TrialBossMainView },
		[MODULE_Common_Enum.ServerBoss]: { battleType: EBattleType_Battle_Enum.EBattleTypeServerBoss, viewClazz: TrialBossMainView },
		[MODULE_Common_Enum.DailyFortress]: { battleType: EBattleType_Battle_Enum.EBattleTypeDailyFortress, viewClazz: DailyFortressMainView },
		[MODULE_Common_Enum.Canyon]: { battleType: EBattleType_Battle_Enum.EBattleTypeCanyon, viewClazz: CanyonMainView },
		[MODULE_Common_Enum.Qualifying]: { battleType: EBattleType_Battle_Enum.EBattleTypeQualifying, viewClazz: QualifyingMainView },
		[MODULE_Common_Enum.ProfPagoda]: { battleType: EBattleType_Battle_Enum.EBattleTypeProfPagoda, viewClazz: ProfTowerView },
		[MODULE_Common_Enum.ProfPagodaTeam1]: { battleType: EBattleType_Battle_Enum.EBattleTypeProfPagoda, viewClazz: TowerEntranceView },
	};

	protected getValidState(): boolean {
		return true;
	}

	public addEvents(): void {
		super.addEvents();
		// NoticeMgr.Ins.addNoticeListener(NoticeType.CampaignMenu, this.noticeParent, { x: -48, y: 25 });
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.CampaignMenu, this.noticeSp, this.noticeLb, { showNum: true, onlyCountOne: true });
	}

	public removeEvents(): void {
		super.removeEvents();
		NoticeMgr.Ins.removeNoticeListener(NoticeType.CampaignMenu);
	}

	protected onClickEventHandler() {
		let isForce = false;
		for (let moduleId in this.moduleMap) {
			let info = this.moduleMap[moduleId];
			if (!BattleMgr.Ins.isInBattle(info.battleType) && UIMgr.Ins.isOpen(info.viewClazz)) {
				isForce = true;
			}
		}

		this.dispatchEvent(BottomMenuViewEventType.Click, isForce);
	}
}
