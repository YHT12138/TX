import { ConstLO } from "../../config/ConstLO";
import { DailyFortressChapterLO } from "../../config/DailyFortressChapterLO";
import { DailyFortressStageLO } from "../../config/DailyFortressStageLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Challenge_DailyFortress_C2S } from "../../proxy/proto/DailyFortressProto";
import { DailyFortressProxy } from "../../proxy/proxy/DailyFortressProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { DailyFortressMainView } from "./DailyFortressMainView";
import { DailyFortressEventType } from "./types/DailyFortressEventType";

@RefClass
@MVCRegister
export class DailyFortressModule extends BaseModule<DailyFortressEventType> {
	private static _instance: DailyFortressModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!DailyFortressModule._instance) {
			DailyFortressModule._instance = new DailyFortressModule();
		}
		return DailyFortressModule._instance;
	}

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.DailyFortress, this.jumpToDailyFortressView);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.DailyFortress, false).allow) {
			DailyFortressProxy.Ins.GetDailyFortressInfoRequest([]);
		}

		// start 战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openWorldKingMainView.bind(this);
		newBattleConfig.name = i18n("柱的试炼");
		newBattleConfig.getCampFightCap = (camp) => {
			return DailyFortressStageLO.store.getValue(this._curChallengeInfo?.stageCode ?? 0)?.fightCapacity ?? 0;
		};
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeDailyFortress, newBattleConfig);
		// end

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);

		// start 注册红点
		NoticeMgr.Ins.registerCB(NoticeType.DailyFortress, this.checkDailyFortress, this, MODULE_Common_Enum.DailyFortress);
		// end 注册红点

		DailyFortressChapterLO.store.foreach((code: number, cfg: DailyFortressChapterLO) => {
			this._chapterMap2Stage.setValue(code, cfg.stageL);
		});
	}

	onExitGame() {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.DailyFortress, this.jumpToDailyFortressView);

		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeDailyFortress);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		NoticeMgr.Ins.removeCB(NoticeType.DailyFortress);

		// 清除数据
		this._hBuyTimes = 0;
		this._cTimes = 0;
		this._stageL.clear();
		this._passStageRecord.clear();
		this._chapterMap2Stage.clear();
		this._isFetched = false;
		this._curChallengeInfo = undefined;
	}

	onLoad() {}

	onUpdateData(): void {
		this._onOnNewDayPushHandler();
	}

	private openWorldKingMainView() {
		UIMgr.Ins.closeByLayerType(UILayerType.View);
		UIMgr.Ins.open(DailyFortressMainView, UILayerType.View);
	}

	/**
	 * 跨天
	 */
	private _onOnNewDayPushHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.DailyFortress, false).allow) {
			DailyFortressProxy.Ins.GetDailyFortressInfoRequest([{ isNewDayUpdate: true }]);
		}
	}

	private jumpToDailyFortressView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		UIMgr.Ins.open(DailyFortressMainView, UILayerType.FullScreen);
	}

	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this._isFetched) {
			return;
		}

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.DailyFortress, false).allow) {
			DailyFortressProxy.Ins.GetDailyFortressInfoRequest([]);
		}
	}

	// 已兑换次数
	private _hBuyTimes: number = 0;
	// 当前次数
	private _cTimes: number = 0;
	// 通关关卡记录
	private _stageL: List<number> = new List<number>();
	// 通关关卡记录
	private _passStageRecord: Dictionary<number, List<number>> = new Dictionary<number, List<number>>();
	// 章节-关卡映射
	private _chapterMap2Stage: Dictionary<number, List<number>> = new Dictionary<number, List<number>>();
	// 是否拉过数据
	private _isFetched: boolean = false;
	// 当前正在挑战的关卡信息
	private _curChallengeInfo: Challenge_DailyFortress_C2S = undefined;
	// 当前选中的章节

	public get hBuyTimes() {
		return this._hBuyTimes;
	}
	public set hBuyTimes(hBuyTimes: number) {
		this._hBuyTimes = hBuyTimes;
		this.dispatchEvent(DailyFortressEventType.HBuyTimesUpdate, this._hBuyTimes);
	}

	public get cTimes() {
		return this._cTimes;
	}
	public set cTimes(cTimes: number) {
		this._cTimes = cTimes;
		this.dispatchEvent(DailyFortressEventType.CTimesUpdate, this._cTimes);
		NoticeMgr.Ins.updateNotice(NoticeType.DailyFortress);
	}

	public set stageL(stageL: List<number>) {
		this._isFetched = true;

		stageL = stageL ?? new List<number>();
		this._stageL = stageL;
		this._passStageRecord.clear();
		this._stageL.forEach((code: number) => {
			for (let i = 0, len = this._chapterMap2Stage.length; i < len; i++) {
				let stagesPerChapter = this._chapterMap2Stage.getValueByIndex(i);
				if (stagesPerChapter.indexOf(code) != -1) {
					let chapterCode = this._chapterMap2Stage.getKeyByIndex(i);
					if (this._passStageRecord.contains(chapterCode)) {
						this._passStageRecord.getValue(chapterCode).add(code);
					} else {
						this._passStageRecord.add(chapterCode, new List<number>(code));
					}
					break;
				}
			}
		});

		// 升序排序
		this._passStageRecord.foreach((chapterCode: number, stagesCode: List<number>) => {
			stagesCode.sort();
		});

		this.dispatchEvent(DailyFortressEventType.StageLUpdate);
	}

	/**
	 * 根据章节code获取最新通过的关卡code
	 * @param chapterCode
	 * @returns
	 */
	public getPassNewlyStageCodeByChapterCode(chapterCode: number): number | null {
		let stagesCode = this._passStageRecord.getValue(chapterCode);
		if (!stagesCode || stagesCode.length == 0) {
			return null;
		}

		return stagesCode.get(stagesCode.length - 1);
	}

	/**
	 * 通过章节code获取通关关卡code
	 * @param chapterCode
	 * @returns
	 */
	public getPassStagesCodeByChapterCode(chapterCode: number): List<number> {
		return this._passStageRecord.getValue(chapterCode) ?? new List<number>();
	}

	public openBuyTimeView() {
		// let vipTime: number = VipLO.get(PlayerModule.Ins.playerVip.vipLevel).dailyFortressBuyTimesLimit;

		// let bottom_tips = "";
		// let fail_buy_tips = "次数已达上限";
		// let nextVip = -1;
		// if (this.hBuyTimes >= vipTime) {
		// 	for (let i = PlayerModule.Ins.playerVip.vipLevel + 1, len = VipLO.store.length - 1; i < len; i++) {
		// 		if (VipLO.get(i).dailyFortressBuyTimesLimit > this.hBuyTimes) {
		// 			nextVip = i;
		// 			break;
		// 		}
		// 	}

		// 	if (nextVip == -1) {
		// 		fail_buy_tips = `今日购买次数达到最大！`;
		// 	} else {
		// 		fail_buy_tips = `VIP${nextVip}可继续兑换`;
		// 	}

		// 	bottom_tips = `<color=#4f3920>你当前为<color=#c74e24>VIP${PlayerModule.Ins.playerVip.vipLevel}</color>，<color=#4f3920>还可以兑换<color=#c74e24>0</color>次</color></color>`;
		// } else {
		// 	bottom_tips = `<color=#4f3920>你当前为<color=#c74e24>VIP${PlayerModule.Ins.playerVip.vipLevel}</color>，还可以兑换<color=#c74e24>${vipTime - this.hBuyTimes}</color>次</color>`;
		// }

		// if (this.hBuyTimes >= vipTime && nextVip == -1) {

		let DailyFortressShowConfig: [number, string, number] = JSON.parse(ConstLO.get("DailyFortressShowConfig").constValue);
		let actCode = DailyFortressShowConfig[0];
		let cardName = DailyFortressShowConfig[1];
		let rewardTime = DailyFortressShowConfig[2];

		let info = ActivityModule.Ins.getInfo(actCode);
		let data = ActivityModule.Ins.getData(actCode);

		if (!info || !data) {
			PopMgr.Ins.show(i18n("试炼特权还未到开启时间！"));
			return;
		}

		if (data.buyDt > 0 && this.checkCardHasPass(info.config[1], data.buyDt)) {
			if (this._cTimes <= 0) {
				PopMgr.Ins.show(i18n("今日已无挑战次数"));
			} else {
				PopMgr.Ins.show(i18n("您已激活试炼特权"));
			}
		} else {
			let color1 = ColorUtils.hexToCCColor(0x432c1b);
			let color2 = ColorUtils.hexToCCColor(0xb7320e);

			let tipStr = [];
			tipStr.push({ text: i18n("购买"), style: { size: 30, textColor: color1 } });
			tipStr.push({ text: cardName, style: { size: 30, textColor: color2 } });
			tipStr.push({ text: "，", style: { size: 30, textColor: color1 } });
			tipStr.push({ text: i18n("\n可额外获得"), style: { size: 30, textColor: color1 } });
			tipStr.push({ text: rewardTime, style: { size: 30, textColor: color2 } });
			tipStr.push({ text: i18n("次挑战次数!"), style: { size: 30, textColor: color1 } });
			let params = {
				clickCB: (ret: { type: number }) => {
					if (ret && ret.type) {
						ActivityModule.Ins.openViewByCode(actCode);
					}
				},
				commonTips: tipStr,
				noCancelBtn: true,
				btnStyle: {
					confirm: {
						text: i18n("前往"),
						color: BTN_COLOR.YELLOW,
					},
				},
			};
			UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
		}
		// } else {
		// 	let viewData: CommonBuyTimesData = {
		// 		moduleId: MODULE_Common_Enum.DailyFortress,
		// 		curNum: this.cTimes,
		// 		hasBuyNum: this.hBuyTimes,
		// 		maxBuyNum: vipTime,
		// 		itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000125 },
		// 		bottom_tips: bottom_tips,
		// 		fail_buy_tips: fail_buy_tips,
		// 		buyCB: (num: number) => {
		// 			let c2s: BuyTimes_DailyFortress_C2S = new BuyTimes_DailyFortress_C2S();
		// 			c2s.times = num;
		// 			DailyFortressProxy.Ins.BuyTimesRequest(c2s, []);
		// 		},
		// 	};

		// 	UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
		// }
	}

	/**检查活动是否过期(过期返回false) */ //dayNum;卡的总时间  buyDt:购买成功的时间戳
	private checkCardHasPass(dayNum: number, buyDt: number) {
		let time = dayNum;
		//当前时间
		let serverTime = TimerManager.Ins.getServerTime();
		//买的时间
		let reallyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(buyDt));

		//已经过去的时间
		let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60));

		return time > passDay;
	}

	/**获取购买的时间（取整数天） */
	private getReallyTime(buyDt: number) {
		let date = new Date(buyDt * 1000);
		date.setHours(0, 0, 0);
		return Math.floor(date.getTime() / 1000);
	}

	public ChallengeRequest(c2s: Challenge_DailyFortress_C2S, args: any[]) {
		this._curChallengeInfo = c2s;
		DailyFortressProxy.Ins.ChallengeRequest(c2s, [c2s]);
	}

	/////////////////////////////红点检测////////////////////////////////
	private checkDailyFortress() {
		return this._cTimes - this.hBuyTimes > 0;
	}

	////////////////////////////////////////////////////////////////////
}
