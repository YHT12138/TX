import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IRnakSubViewItemData, RnakSubViewItem } from "../rank/items/RnakSubViewItem";
import { RankModule } from "../rank/RankModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { CanyonModule } from "./CanyonModule";
import { RankAndRewardConfig } from "../rank/types/RankEnumType";
import { RankConfig } from "../rank/RankConfig";
import { TimerManager } from "../../core/manager/TimerManager";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { CanyonEventType } from "./types/CanyonEventType";
import { CanyonBattleView } from "./CanyonBattleView";
import { CommonModule } from "../common/CommonModule";
import { GameButton } from "../../extension/game/GameButton";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BuyCount_Canyon_C2S, CanyonRewardType_Canyon_Enum, CanyonStatusType_Canyon_Enum, ReceiveRewards_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { CostList } from "../common/entites/base/CostList";
import { VipLO } from "../../config/VipLO";
import { PlayerModule } from "../player/PlayerModule";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { List } from "../../extension/basecore/List";
import { IEntityData } from "../common/entites/base/IEntityData";
import { SReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { CanyonLO } from "../../config/CanyonLO";
import { ConstLO } from "../../config/ConstLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CanyonConfirmFormationView } from "./CanyonConfirmFormationView";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { CanyonSelectBuffViewVo } from "./vos/CanyonSelectBuffViewVo";
import { CanyonSelectBuffView } from "./CanyonSelectBuffView";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GameLabel } from "../../extension/game/GameLabel";
import { ActivityConfig } from "../activity/ActivityConfig";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { CommonRankItem_GameDef_S2C } from "../../proxy/proto/GameDefProto";

@RefClass
export class CanyonMainView extends BaseView {
	private back_btn: CommonButtonComponent;
	private help_btn: CommonButtonComponent;
	private rank_btn: CommonButtonComponent;
	private challenge_btn: GameButton;
	private buyIcon: GameSprite;
	private buyTimes: cc.Label;
	private btn_add: CommonButtonComponent;
	private rank_lb: cc.Label;
	private stage_lb: cc.Label;
	private rank_list: ScrollerListComponent<IRnakSubViewItemData>;
	private countdown_lb: cc.Label;
	private countdown_tip_lb: cc.Label;
	private hero_model: RoleSpine;
	private zhujue_tip_node: cc.Node;
	private cur_stage_lb: cc.Label;
	private challenge_btn_1: GameButton;
	private _btnAct: CommonButtonComponent;

	//
	private _module: CanyonModule = CanyonModule.Ins;
	// 倒计时
	private _countDownTimer: number = 0;
	// 当前时间
	private _curDate: Date = new Date();
	// 结束时间
	private _overDate: Date = new Date();
	// 玩法开启结算时间
	private _entranceCfg: [number[], number[], number[]] = undefined;

	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_main_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.rank_btn = this.ResBase.getComponent("rank_btn", CommonButtonComponent);
		this.buyIcon = this.ResBase.getComponent("buyIcon", GameSprite);
		this.buyTimes = this.ResBase.getComponent("buyTimes", cc.Label);
		this.btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
		this.challenge_btn = this.ResBase.getComponent("challenge_btn", GameButton);
		this.challenge_btn_1 = this.ResBase.getComponent("challenge_btn_1", GameButton);
		this.rank_lb = this.ResBase.getComponent("rank_lb", cc.Label);
		this.stage_lb = this.ResBase.getComponent("stage_lb", cc.Label);
		this.rank_list = this.ResBase.getComponent("rank_list", ScrollerListComponent);
		this.rank_list.setItemComponent(RnakSubViewItem);
		this.countdown_lb = this.ResBase.getComponent("countdown_lb", cc.Label);
		this.countdown_tip_lb = this.ResBase.getComponent("countdown_tip_lb", cc.Label);
		this.hero_model = this.ResBase.getComponent("hero_model", RoleSpine);
		let comp123 = this.hero_model.getComponent(SummonerModelHelpComp) ?? this.hero_model.addComponent(SummonerModelHelpComp);
		this.updateModule();
		this.zhujue_tip_node = this.ResBase.getNode("zhujue_tip_node");
		this.cur_stage_lb = this.ResBase.getComponent("cur_stage_lb", cc.Label);
		this._btnAct = this.ResBase.getComponent("btnAct", CommonButtonComponent);
		cc.tween(this.zhujue_tip_node)
			.repeatForever(cc.tween(this.zhujue_tip_node).to(0.3, { opacity: 255 }).delay(4).to(0.3, { opacity: 0 }).delay(4))
			.start();
	}

	/**更新模型 */
	updateModule() {
		this.hero_model.source = SummonerUtils.getSummonerSkinPath(); //"model/ZHUJUE_01/ZHUJUE_01";
	}

	public initRunData() {
		super.initRunData();
		this._updateInfo();
		this._updateRank();
		this._updateActBtn();
		this._isOpen = false;

		if (this._countDownTimer) {
			TimeMgr.Ins.remove(this._countDownTimer);
			this._countDownTimer = 0;
		}
		this._updateTimer();
		this._countDownTimer = TimeMgr.Ins.callInterval(1, this._updateTimer.bind(this));

		// 没调领奖励接口
		if (this._module.stageInfo.status != CanyonStatusType_Canyon_Enum.Zero) {
			// 调完改接口会重置状态
			let c2s: ReceiveRewards_Canyon_C2S = new ReceiveRewards_Canyon_C2S();
			c2s.rewardType = CanyonRewardType_Canyon_Enum.Total;
			CanyonProxy.Ins.ReceiveRewardsRequest(c2s, [c2s]);

			// 有奖励则弹出奖励界面
			// let rewardList = new List<IEntityData>();
			// this._module.stageInfo?.rewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			// 	rewardList.add({
			// 		type: reward.type,
			// 		code: reward.code,
			// 		num: reward.num,
			// 	});
			// });
			// this._module.stageInfo?.specialRewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			// 	rewardList.add({
			// 		type: reward.type,
			// 		code: reward.code,
			// 		num: reward.num,
			// 	});
			// });
		}

		// 战斗结算界面
		let isOpenResultView = UserCacheMgr.Ins.getData(CanyonModule.EnterIntoCanyon);
		if (isOpenResultView && isOpenResultView[CanyonModule.EnterIntoCanyon]) {
			let rewardList = new List<IEntityData>();
			this._module.stageInfo?.totalRewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
				rewardList.add({
					type: reward.type,
					code: reward.code,
					num: reward.num,
				});
			});
			this._module.showResultview(this._module.stageInfo.lastRoundStageId, rewardList);
		}

		// 未选择扫荡buff
		if (this._module.stageInfo.hasMoppedUp && !this._module.stageInfo.hasSweepBuffDealed) {
			CanyonProxy.Ins.DealSweepBuffRequest([]);
		}

		// 有未选择的buff
		if (this._module.buffPool.length > 0) {
			let viewVo: CanyonSelectBuffViewVo = new CanyonSelectBuffViewVo();
			viewVo.isShowQuickSelectBtn = true;
			UIMgr.Ins.open(CanyonSelectBuffView, UILayerType.View, viewVo);
		}
	}

	protected addEvents() {
		super.addEvents();
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.rank_btn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this.btn_add.addListener(BtnEventType.OnTouchEnd, this._onAddChallengeBtnTouchEndHandler, this);
		this.challenge_btn.addListener(BtnEventType.OnTouchEnd, this._onChallBtnTouchEndHandler, this);
		this.challenge_btn_1.addListener(BtnEventType.OnTouchEnd, this._onChallBtnTouchEndHandler, this);

		BattleModule.Ins.addListener(BattleModuleEventType.ReceiveNewBattle, this._onReceiveNewBattleHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.SweepRResponse, this._onSweepRResponseHandler, this);
		CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
		SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
		NoticeMgr.Ins.addNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.CanyonWarOrder), this._btnAct.node, { scale: 0.6 });
		this._btnAct.addListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.rank_btn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this.btn_add.removeListener(BtnEventType.OnTouchEnd, this._onAddChallengeBtnTouchEndHandler, this);
		this.challenge_btn.removeListener(BtnEventType.OnTouchEnd, this._onChallBtnTouchEndHandler, this);
		this.challenge_btn_1.removeListener(BtnEventType.OnTouchEnd, this._onChallBtnTouchEndHandler, this);

		BattleModule.Ins.removeListener(BattleModuleEventType.ReceiveNewBattle, this._onReceiveNewBattleHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.SweepRResponse, this._onSweepRResponseHandler, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
		SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.CanyonWarOrder));
		this._btnAct.removeListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

	}
	public onDataUpdate(source: any, args: any[]) {
		let code = args[0]
		if (code && code == EActivityType_Activity_Enum.CanyonWarOrder) {
			this._updateActBtn()
		}
	}
	private _updateActBtn() {
		if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.CanyonWarOrder)) {
			this._btnAct.node.active = true;
			let info = ActivityConfig.Ins.getActivityImg(EActivityType_Activity_Enum.CanyonWarOrder);
			let icon = "ext_ui/activity/entranceIcon/" + JSON.parse(info.img_icon)[0];
			let text = JSON.parse(info.des_title)[0];
			this._btnAct.getComponent(GameSprite).source = icon;
			this._btnAct.node.children[0].getComponent(GameLabel).string = text;
		}
		else {
			//判断是不是小于

			let curId = CanyonModule.Ins?.stageInfo?.hStageId ?? 0;

			let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.CanyonWarOrder);
			if (!info) {
				this._btnAct.node.active = false;
			}
			else {
				let needLevel = info.config[0][3];
				if (curId < needLevel) {
					this._btnAct.node.active = true;
				}
				else {
					this._btnAct.node.active = false;
				};
			}
		}
	}


	private _onOrderBtnClick(): void {
		let curStage = 1;
		let stageLen = CanyonLO.store.length;
		if (CanyonModule.Ins?.stageInfo?.stageId) {
			curStage = CanyonModule.Ins.stageInfo.stageId > stageLen ? stageLen : CanyonModule.Ins.stageInfo.stageId;
		}
		let curId = curStage - 1; // 已经通关的层数

		let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.CanyonWarOrder);
		let needLevel = info.config[0][3];

		if (curId >= needLevel) {
			ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CanyonWarOrder);
		}
		else {

			PopMgr.Ins.show(i18n`通过${needLevel}关解锁`);
		}


	}

	/**打开玩法说明 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.Canyon,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		this.close();
	}

	/**
	 * 打开排行榜
	 */
	private _onRankBtnTouchEndHandler() {
		console.log("_onRankBtnTouchEndHandler")
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "CanyonRank" });
	}

	/**
	 * 购买次数
	 */
	private _onAddChallengeBtnTouchEndHandler() {
		let canBuyTime = VipLO.get(PlayerModule.Ins.playerVip.vipLevel).canyonBuyTimes;
		if (this._module.stageInfo.purchaseNum >= canBuyTime) {
			PopMgr.Ins.show(i18n("购买次数不足"));
			return;
		}

		let costList: CostList = null;
		for (let i = 0, len = PublicBuyCostLO.store.length; i < len; i++) {
			let cfg = PublicBuyCostLO.store.get(i);
			if (cfg.type == MODULE_Common_Enum.Canyon) {
				costList = cfg.costs;
				break;
			}
		}

		if (!costList) {
			this.logWarning("找不到购买次数消耗配置");
			return;
		}

		let costEntity = costList.entites.get(0);

		UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
			costTips: i18n("，购买一次闯关次数吗？"),
			source: "canoyonBuyTime",
			cost: [[costEntity.type, costEntity.code, costEntity.num]],
			cb: true,
			clickCB: (ret) => {
				if (ret.type === 1) {
					let c2s: BuyCount_Canyon_C2S = new BuyCount_Canyon_C2S();
					c2s.num = 1;
					CanyonProxy.Ins.BuyCountRequest(c2s, []);
				}
			},
		});
	}

	private _onChallBtnTouchEndHandler() {
		if (!this._isOpen) {
			return;
		}

		let maxStageId = CanyonLO.store.length;
		if (!this._module.stageInfo.isNewRound && this._module.stageInfo.stageId > maxStageId) {
			// 已通关
			PopMgr.Ins.show(i18n("您本轮无限列车已全部通关"));
			return;
		}

		if (this._module.stageInfo.cTimes > 0) {
			if (this._module.stageInfo.hasMoppedUp) {
				UIMgr.Ins.open(CanyonConfirmFormationView, UILayerType.View);
			} else {
				let sweepStageNum = this._module.stageInfo.hStageId - Number(ConstLO.get("CanyonMopUpSectionNum").constValue);
				let costTips = "";
				if (this._module.stageInfo.isNewRound) {
					costTips = i18n`上次最高闯关${this._module.stageInfo.hStageId}波，本次可扫荡到第${sweepStageNum}波`;
				} else {
					costTips = i18n`本期最高闯关${this._module.stageInfo.hStageId}波，本次可扫荡到第${sweepStageNum}波(已获的奖励的关卡无法重复获得)`;
				}

				let param: ICommonTipsDialogData = {
					commonTips: costTips,
					// cb: true,
					// source: "MagicalUpLevelSubView",
					clickCB: (ret: { type: number }) => {
						if (ret.type) {
							CanyonProxy.Ins.SweepRequest([{ sweepStageNum: sweepStageNum }]);
						}
					},
					clickBtnClose: true,
				};
				CommonModule.Ins.showCommonTip(param);
			}
		} else {
			let costList: CostList = null;
			for (let i = 0, len = PublicBuyCostLO.store.length; i < len; i++) {
				let cfg = PublicBuyCostLO.store.get(i);
				if (cfg.type == MODULE_Common_Enum.Canyon) {
					costList = cfg.costs;
					break;
				}
			}

			if (!costList) {
				this.logWarning("找不到购买次数消耗配置");
				return;
			}

			let costEntity = costList.entites.get(0);

			if (this._module.stageInfo.hasMoppedUp) {
				let param: ICommonTipsDialogData = {
					costTips: i18n`，再次上车？`,
					cost: [[costEntity.type, costEntity.code, costEntity.num]],
					// cb: true,
					btnStyle: { cancel: { text: i18n("取消"), color: BTN_COLOR.PURPLE }, confirm: { text: i18n("确定"), color: BTN_COLOR.YELLOW } },
					// source: "GuildTranscriptchallengeBoss",
					clickCB: (ret: { type: number }) => {
						if (ret.type == 0 || !EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], true)) {
							return;
						}

						let buyCountCb = () => {
							UIMgr.Ins.open(CanyonConfirmFormationView, UILayerType.View);
						};

						let canBuyTime = VipLO.get(PlayerModule.Ins.playerVip.vipLevel).canyonBuyTimes;
						if (this._module.stageInfo.purchaseNum >= canBuyTime) {
							PopMgr.Ins.show(i18n("购买次数不足"));
							return;
						}

						let c2s: BuyCount_Canyon_C2S = new BuyCount_Canyon_C2S();
						c2s.num = 1;
						CanyonProxy.Ins.BuyCountRequest(c2s, [{ buyCountCb: buyCountCb }]);
					},
					clickBtnClose: true,
				};
				CommonModule.Ins.showCommonTip(param);
			} else {
				let sweepStageNum = this._module.stageInfo.hStageId - Number(ConstLO.get("CanyonMopUpSectionNum").constValue);
				let costTips = "";
				if (this._module.stageInfo.isNewRound) {
					costTips = i18n`，再次进行扫荡？上次最高闯关${this._module.stageInfo.hStageId}波，本次可扫荡到第${sweepStageNum}波`;
				} else {
					costTips = i18n`，再次进行扫荡？本期最高闯关${this._module.stageInfo.hStageId}波，本次可扫荡到第${sweepStageNum}波(已获的奖励的关卡无法重复获得)`;
				}

				let param: ICommonTipsDialogData = {
					costTips: costTips,
					cost: [[costEntity.type, costEntity.code, costEntity.num]],
					// cb: true,
					btnStyle: { cancel: { text: i18n("取消"), color: BTN_COLOR.PURPLE }, confirm: { text: i18n("确定"), color: BTN_COLOR.YELLOW } },
					// source: "GuildTranscriptchallengeBoss",
					clickCB: (ret: { type: number }) => {
						if (ret.type == 0 || !EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], true)) {
							return;
						}

						let buyCountCb = () => {
							CanyonProxy.Ins.SweepRequest([{ sweepStageNum: sweepStageNum }]);
						};

						let canBuyTime = VipLO.get(PlayerModule.Ins.playerVip.vipLevel).canyonBuyTimes;
						if (this._module.stageInfo.purchaseNum >= canBuyTime) {
							PopMgr.Ins.show(i18n("购买次数不足"));
							return;
						}

						let c2s: BuyCount_Canyon_C2S = new BuyCount_Canyon_C2S();
						c2s.num = 1;
						CanyonProxy.Ins.BuyCountRequest(c2s, [{ buyCountCb: buyCountCb }]);
					},
					clickBtnClose: true,
				};
				CommonModule.Ins.showCommonTip(param);
			}
		}
	}

	/**
	 * 接收到战报
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onReceiveNewBattleHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (!battleVo || battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeCanyon) {
			return;
		}

		if (!UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			UIMgr.Ins.open(CanyonBattleView, UILayerType.View);
		}
	}

	private _onStageInfoUpdateHandler() {
		this._updateInfo();
	}

	/**
	 * 扫荡成功
	 */
	private _onSweepRResponseHandler() {
		this._updateRank();
	}

	/**
	 * 奖励界面关闭时回调
	 */
	private _onCloseCommonRewardHadle() {
		if (this._module.stageInfo.hasMoppedUp && !this._module.stageInfo.hasSweepBuffDealed) {
			CanyonProxy.Ins.DealSweepBuffRequest([]);
		}
	}

	public updateView(args?: any) {
		super.updateView(args);
	}

	/**
	 * 更新挑战次数
	 */
	private _updateInfo() {
		this.buyTimes.string = i18n`进入次数：${this._module.stageInfo.cTimes}`;

		// 显隐次数购买按钮
		let canBuyTime = VipLO.get(PlayerModule.Ins.playerVip.vipLevel).canyonBuyTimes;
		if (this._module.stageInfo.purchaseNum >= canBuyTime) {
			this.btn_add.node.active = true;
		} else {
			this.btn_add.node.active = false;
		}

		// 挑战按钮
		// if (!this._module.stageInfo.hasMoppedUp) {
		// 	this.challenge_btn.node.getChildByName("Label").getComponent(cc.Label).string = "";
		// } else {
		// 	this.challenge_btn.node.getChildByName("Label").getComponent(cc.Label).string = "进入闯关";
		// }

		if (this._module.stageInfo.cTimes > 0) {
			this.challenge_btn_1.node.active = false;
			this.challenge_btn.node.active = true;

			this.challenge_btn.node.getChildByName("Label").getComponent(cc.Label).string = i18n("准备上车");
		} else {
			this.challenge_btn_1.node.active = true;
			this.challenge_btn.node.active = false;

			let costList: CostList = null;
			for (let i = 0, len = PublicBuyCostLO.store.length; i < len; i++) {
				let cfg = PublicBuyCostLO.store.get(i);
				if (cfg.type == MODULE_Common_Enum.Canyon) {
					costList = cfg.costs;
					break;
				}
			}

			if (!costList) {
				this.logWarning("找不到购买次数消耗配置");
				return;
			}

			let costEntity = costList.entites.get(0);

			this.challenge_btn_1.node.getChildByName("Label").getComponent(cc.Label).string = i18n("再次上车");
			this.challenge_btn_1.node.getChildByName("btn_buy_icon").getComponent(GameSprite).source = costEntity.icon;
			this.challenge_btn_1.node.getChildByName("buy_cost_num").getComponent(cc.Label).string = costEntity.num + "";
		}

		let curStage = 1;
		let stageLen = CanyonLO.store.length;
		if (CanyonModule.Ins?.stageInfo?.stageId) {
			curStage = CanyonModule.Ins.stageInfo.stageId > stageLen ? stageLen : CanyonModule.Ins.stageInfo.stageId;
		}
		this.cur_stage_lb.string = i18n`正在挑战第${curStage}波`;

		let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.Canyon).timeConfig);
		this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();

		this._entranceCfg = null;
		for (let i = 0, len = entranceTime.length; i < len; i++) {
			let entranceCfgTmp = entranceTime[i];
			if (curDay >= entranceCfgTmp[2][0] && curDay <= entranceCfgTmp[2][1]) {
				this._entranceCfg = entranceCfgTmp;
				break;
			}
		}
	}

	/**
	 * 更新排行榜
	 */
	private _updateRank() {
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeCanyon, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
			if (info.err > 0) {
				return;
			}
			this.rank_lb.string = info.selfRank.rank > 0 ? i18n`我的排名:${info.selfRank.rank}` : i18n("我的排名:未上榜");
			this.stage_lb.string = info.selfRank.key ? i18n`${info.selfRank.key}` : i18n("0关");

			let rankCfg: RankAndRewardConfig = RankConfig.CanyonRank[0] as RankAndRewardConfig;

			let keyString = rankCfg.rankTypeTxt ?? "";
			let decorateValueFunc = rankCfg.decorateValueFunc;

			let listData: IRnakSubViewItemData[] = [];
			info.ranks?.forEach((rank) => {
				listData.push({ rankData: rank, keyString: keyString, decorateValueFunc: decorateValueFunc, decorateItemBgFunc: (data: CommonRankItem_GameDef_S2C) => {
					console.log("1231243 ",data)
					let res = "canyon/ui/ui_atlas/shouweizhan1_bar4.png";
					switch (data.rank) {
						case 1: {
							res = "canyon/ui/ui_atlas/shouweizhan1_bar1.png";
							break;
						}
						case 2: {
							res = "canyon/ui/ui_atlas/shouweizhan1_bar2.png";
							break;
						}
						case 3: {
							res = "canyon/ui/ui_atlas/shouweizhan1_bar3.png";
							break;
						}
					}
					return res;
				},});
			});
			this.rank_list.dataProvider = listData;
		});
	}



	private _isOpen: boolean = false;

	/**
	 * 结束倒计时
	 */
	private _updateTimer() {
		this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();

		if (curDay == 7) {
			this._isOpen = false;
			this.countdown_tip_lb.string = i18n("距离发车还剩：");
			this.countdown_lb.string = `${TimerManager.Ins.getFormatBySecond3(TimerManager.Ins.getLeftTime([24, 0, 0]))}`;
			UIUtils.setGrey(this.challenge_btn.node, true);
			UIUtils.setGrey(this.challenge_btn_1.node, true);
		} else {
			if (!this._entranceCfg) {
				this.countdown_tip_lb.string = "";
				this.countdown_lb.string = "";
				return;
			}

			this._isOpen = true;
			this.countdown_tip_lb.string = i18n("距离结束还剩：");
			this.countdown_lb.string = TimerManager.Ins.getFormatBySecond3((this._entranceCfg[2][1] - curDay) * 24 * 60 * 60 + TimerManager.Ins.getLeftTime([24, 0, 0]));
			UIUtils.setGrey(this.challenge_btn.node, false);
			UIUtils.setGrey(this.challenge_btn_1.node, false);
		}
	}

	/**
	 * 获取挑战按钮位置
	 * @returns
	 */
	public getChallengeBtn() {
		return this.challenge_btn?.node.convertToWorldSpaceAR(cc.Vec3.ZERO) || cc.Vec3.ZERO;
	}

	protected onClose(): void {
		if (this._countDownTimer) {
			TimeMgr.Ins.remove(this._countDownTimer);
			this._countDownTimer = 0;
		}

		if (this.zhujue_tip_node) {
			this.zhujue_tip_node.stopAllActions();
		}

		super.onClose();
	}
}
