import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildModule } from "./GuildModule";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildTranscriptLO } from "../../config/GuildTranscriptLO";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildTranscriptProxy } from "../../proxy/proxy/GuildTranscriptProxy";
import { ChallengeGuildTranscript_GuildTranscript_C2S, GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptBossLifeInfo_GuildTranscript_S2C, GuildTranscriptKillInfo_GuildTranscript_S2C } from "../../proxy/proto/GuildTranscriptProto";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { BattleVo } from "../battle/vos/BattleVo";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { PlayerModule } from "../player/PlayerModule";
import { GuildTranscriptBossListView } from "./GuildTranscriptBossListView";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { HeroLO } from "../../config/HeroLO";
import { CreepLO } from "../../config/CreepLO";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { GuildTranscriptRankItemVo } from "./vos/GuildTranscriptRankItemVo";
import { GuildTranscriptRankItem } from "./component/GuildTranscriptRankItem";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { UIUtils } from "../../core/utils/UIUtils";
import { ConstLO } from "../../config/ConstLO";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Mathf } from "../../extension/basecore/Mathf";
import { CommonRankAndRewardPanelViewType, RankRewardConfig } from "../rank/types/RankEnumType";
import { RankRewardDataInfo } from "../rank/components/RankRewardDataComponent";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { GuildTranscriptRankingLO } from "../../config/GuildTranscriptRankingLO";
import { List } from "../../extension/basecore/List";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { CommonModule } from "../common/CommonModule";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { HeroModule } from "../hero/HeroModule";
import { BattleFormationComponent } from "../battleFormation/components/BattleFormationComponent";
import { BagModule } from "../bag/BagModule";
import { TimeMgr } from "../../extension/time/TimeMgr";

@RefClass
export class GuildTranscriptMainView extends GuildBasePanel {
	private rank_list: ScrollerListComponent<GuildTranscriptRankItemVo>;
	private back_btn: CommonButtonComponent;
	private help_btn: CommonButtonComponent;
	private reward_btn: CommonButtonComponent;
	private boss_list_btn: CommonButtonComponent;
	private model: RoleSpine;
	private boss_name_lb: cc.Label;
	private blood_pro: commonProgressBar;
	// private blood_pro_lb: cc.Label;
	private my_rank_lb: cc.Label;
	private my_damage_lb: cc.Label;
	private challenge_btn: ColorCostBtnComponent;
	private boss_killed_img: cc.Node;
	private _battleFormationComponent: BattleFormationComponent;

	private CostItemCode: number = 30000184;
	private _module: GuildModule = GuildModule.Ins;
	// 记录打完boss后的奖励
	private _clientReward: SClientReward_GameDef_S2C = undefined;
	// 记录最新的战报id
	private _battleUuid: string = "";
	// 兑换次数消耗配置
	private buyTimeCostCfg: Dictionary<number, PublicBuyCostLO> = new Dictionary<number, PublicBuyCostLO>();
	// 奖励排行数据
	private rankingCfg: Dictionary<number, List<GuildTranscriptRankingLO>> = new Dictionary<number, List<GuildTranscriptRankingLO>>();
	// 显示挑战按钮倒计时
	private _challengeBtnTimer: number = 0;

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildTranscriptMainView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.rank_list = this.ResBase.getComponent("rank_list", ScrollerListComponent);
		this.rank_list.setItemComponent(GuildTranscriptRankItem);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.reward_btn = this.ResBase.getComponent("reward_btn", CommonButtonComponent);
		this.boss_list_btn = this.ResBase.getComponent("boss_list_btn", CommonButtonComponent);
		this.boss_name_lb = this.ResBase.getComponent("boss_name_lb", cc.Label);
		this.blood_pro = this.ResBase.getComponent("blood_pro", commonProgressBar);
		// this.blood_pro_lb = this.ResBase.getComponent("blood_pro_lb", cc.Label);
		this.my_rank_lb = this.ResBase.getComponent("my_rank_lb", cc.Label);
		this.my_damage_lb = this.ResBase.getComponent("my_damage_lb", cc.Label);
		this.model = this.ResBase.getComponent("model", RoleSpine);
		this.challenge_btn = this.ResBase.getComponent("challenge_btn", ColorCostBtnComponent);
		this.boss_killed_img = this.ResBase.getNode("boss_killed_img");
		this._battleFormationComponent = this.ResBase.getComponent("battleFormationComponent", BattleFormationComponent);
		// this._battleFormationComponent.moduleId = MODULE_Common_Enum.GuildTranscript;

		PublicBuyCostLO.store.forEach((cfgTmp) => {
			if (cfgTmp.type == MODULE_Common_Enum.GuildTranscript) {
				this.buyTimeCostCfg.add(cfgTmp.num, cfgTmp);
			}
		});

		GuildTranscriptRankingLO.store.foreach((index: number, cfg: GuildTranscriptRankingLO) => {
			if (this.rankingCfg.contains(cfg.sectionId)) {
				this.rankingCfg.getValue(cfg.sectionId).add(cfg);
			} else {
				this.rankingCfg.add(cfg.sectionId, new List<GuildTranscriptRankingLO>().add(cfg));
			}
		});
	}

	public initRunData() {
		super.initRunData();
		this._updateRankList(true);
		this._updateBossInfo();
		this._updateInfo();
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_btn.addListener(BtnEventType.OnTouchEnd, this._onRewardBtnTouchEndHandler, this);
		this.boss_list_btn.addListener(BtnEventType.OnTouchEnd, this._onBossListBtnTouchEndHandler, this);
		this.challenge_btn.addListener(BtnEventType.OnTouchEnd, this._onChallengeBtnTouchEndHandler, this);

		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.ChallengeGuildTranscriptRResponse, this._onChallengeGuildTranscriptRResponseHandler, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeGuildTranscript, this._onBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);
		BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);
		BagModule.Ins.addItemListen(this.CostItemCode, this._onCostItemChangeHander, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_btn.removeListener(BtnEventType.OnTouchEnd, this._onRewardBtnTouchEndHandler, this);
		this.boss_list_btn.removeListener(BtnEventType.OnTouchEnd, this._onBossListBtnTouchEndHandler, this);
		this.challenge_btn.removeListener(BtnEventType.OnTouchEnd, this._onChallengeBtnTouchEndHandler, this);

		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.ChallengeGuildTranscriptRResponse, this._onChallengeGuildTranscriptRResponseHandler, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeGuildTranscript, this._onBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);
		BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);
		BagModule.Ins.removeItemListen(this.CostItemCode, this._onCostItemChangeHander, this);
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	/**
	 * 玩法说明界面
	 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.GuildTranscript,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.PopTip, vo);
	}

	/**
	 * 查看奖励
	 */
	private _onRewardBtnTouchEndHandler() {
		let curCfg: GuildTranscriptLO = this._module.isLastBossKilled() ? GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1) : this._module.getCurBossCfg();

		GuildModule.Ins.getGuildTranscriptBossInfoById(curCfg.id, (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => {
			let curSelfRank = 0;
			for (let i = 0, len = bossInfo?.killInfo?.length ?? 0; i < len; i++) {
				let infoTmp = bossInfo.killInfo.get(i);
				if (infoTmp.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
					curSelfRank = i + 1;
					break;
				}
			}

			let rewardData: RankRewardDataInfo[] = [];
			if (bossInfo) {
				this.rankingCfg.getValue(bossInfo.sectionId).forEach((cfg: GuildTranscriptRankingLO, index: number) => {
					let rewards: { type: number; code: number; num: number }[] = [];
					(<number[][]>JSON.parse(cfg.rewards)).forEach((reward: number[]) => {
						rewards.push({
							type: reward[0],
							code: reward[1],
							num: reward[2],
						});
					});

					let infoTmp: RankRewardDataInfo = {
						rewardInfo: {
							rank: cfg.rankUpper,
							rankUpper: cfg.rankUpper,
							rankLower: cfg.rankLower,
							rewards: rewards,
						},
						index: index,
					};
					rewardData.push(infoTmp);
				});
			}

			let rankCfg: RankRewardConfig = {
				viewType: CommonRankAndRewardPanelViewType.TOP_REWARD,
				rankType: undefined,
				titleStr: "奖励",
				getCustomInfo: () => {
					let info: { curSelfRank: number; rewardData: RankRewardDataInfo[] } = {
						curSelfRank: curSelfRank,
						rewardData: rewardData,
					};
					return info;
				},
				getTopRerward: () => {
					let rewards = [];

					curCfg.challengeRewards.entites.forEach((loader: IEntityDataLoader) => {
						rewards.push({
							type: loader.type,
							code: loader.code,
							num: loader.num,
						});
					});

					return rewards;
				},
				topTipTxt: "每次挑战奖励",
			};

			UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: [rankCfg] });
		});
	}

	/**
	 * 打开boss列表界面
	 */
	private _onBossListBtnTouchEndHandler() {
		UIMgr.Ins.open(GuildTranscriptBossListView, UILayerType.View);
	}

	private _onChallengeBtnTouchEndHandler() {
		if (this._module.isLastBossKilled()) {
			return;
		}

		let costCfg: [number, number] = JSON.parse(ConstLO.get("GuildFortressInitTimes").constValue);
		let itemCostEntity = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, this.CostItemCode);
		if (GuildModule.Ins.guildTranscriptInfo.purchasedNum >= costCfg[1] && GuildModule.Ins.guildTranscriptInfo.num <= 0 && itemCostEntity.hasNum == 0) {
			PopMgr.Ins.show(i18n("挑战次数不足"));
			return;
		}

		if (GuildModule.Ins.guildTranscriptInfo.num == 0) {
			if (GuildModule.Ins.guildTranscriptInfo.purchasedNum >= costCfg[1]) {
				// 消耗道具，发起挑战
				// let c2s: ChallengeGuildTranscript_GuildTranscript_C2S = new ChallengeGuildTranscript_GuildTranscript_C2S();
				// c2s.id = this._module.guildTranscriptInfo.killedId + 1;
				// c2s.num = 1;
				// GuildTranscriptProxy.Ins.ChallengeGuildTranscriptRequest(c2s, []);
				this._challengeGuild(this._module.guildTranscriptInfo.killedId + 1, 1);
			} else {
				let costList = this.buyTimeCostCfg.getValue(this._module.guildTranscriptInfo.purchasedNum + 1).costs;
				let costEntity = costList.entites.get(0);

				let param: ICommonTipsDialogData = {
					costTips: i18n`，进行本次挑战吗？`,
					cost: [[costEntity.type, costEntity.code, costEntity.num]],
					cb: true,
					btnStyle: { cancel: { text: "取消", color: BTN_COLOR.PURPLE }, confirm: { text: "确定", color: BTN_COLOR.YELLOW } },
					source: "GuildTranscriptchallengeBoss",
					clickCB: (ret: { type: number }) => {
						if (ret.type == 0 || !EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], true)) {
							return;
						}

						// 发起挑战，消耗自动扣
						// let c2s: ChallengeGuildTranscript_GuildTranscript_C2S = new ChallengeGuildTranscript_GuildTranscript_C2S();
						// c2s.id = this._module.guildTranscriptInfo.killedId + 1;
						// c2s.num = 1;
						// GuildTranscriptProxy.Ins.ChallengeGuildTranscriptRequest(c2s, []);
						this._challengeGuild(this._module.guildTranscriptInfo.killedId + 1, 1);
					},
					clickBtnClose: true,
				};
				CommonModule.Ins.showCommonTip(param);
			}
		} else {
			// 发起挑战
			// let c2s: ChallengeGuildTranscript_GuildTranscript_C2S = new ChallengeGuildTranscript_GuildTranscript_C2S();
			// c2s.id = this._module.guildTranscriptInfo.killedId + 1;
			// GuildTranscriptProxy.Ins.ChallengeGuildTranscriptRequest(c2s, []);
			this._challengeGuild(this._module.guildTranscriptInfo.killedId + 1);
		}
	}

	/**
	 * 发起挑战，消耗服务端自动扣
	 * @param id bossId
	 * @param num 次数 
	 */
	private _challengeGuild(id: number, num: number = undefined) {
		let c2s: ChallengeGuildTranscript_GuildTranscript_C2S = new ChallengeGuildTranscript_GuildTranscript_C2S();
		c2s.id = id;
		c2s.num = num;
		GuildTranscriptProxy.Ins.ChallengeGuildTranscriptRequest(c2s, []);

		this.challenge_btn.node.active = false;
		this._challengeBtnTimer = TimeMgr.Ins.callLater(1, this._showChallengeBtn.bind(this));
	}

	/**
	 * 显示挑战按钮
	 */
	private _showChallengeBtn() {
		this._clearChallengeBtnTimer();
		this.challenge_btn.node.active = true;
	}

	/**
	 * boss数据更新
	 */
	private _onGuildTranscriptBossInfoUpdateHandler() {
		this._updateRankList();
		this._updateBossInfo();
	}

	/**
	 * 基础数据更新
	 */
	private _onGuildTranscriptInfoUpdateHandler() {
		this._updateInfo();
	}

	/**
	 * 挑战boss成功
	 */
	private _onChallengeGuildTranscriptRResponseHandler(target: GuildModule, args: [SClientReward_GameDef_S2C]) {
		this._clientReward = args[0];
	}

	/**
	 * 发起挑战回调
	 */
	private _onBattleHandler(target: BattleMgr, args: [string]) {
		// 战斗标识
		let uuid = args[0];
		this._battleUuid = uuid;

		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);
	}

	/**
	 * 战斗界面关闭
	 */
	private _onBattleViewCloseHandler(target: BattleModule, args: [BattleVo]) {
		let vo: BattleVo = args[0];
		if (vo?.uuid == this._battleUuid && this._clientReward) {
			let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(this._clientReward);
			if (rewardList && rewardList.length > 0) {
				// 打开奖励界面
				UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: rewardList.rewardList, serverReward: rewardList });
			}
		}
	}

	/**
	 * 消耗道具更新
	 */
	private _onCostItemChangeHander() {
		this._updateInfo();
	}

	public updateView(args: any) {
		super.updateView(args);
	}

	/**
	 * 更新基本信息
	 */
	private _updateInfo() {
		// 找到当前展示的boss
		let curCfg: GuildTranscriptLO = this._module.isLastBossKilled() ? GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1) : this._module.getCurBossCfg();
		let heroCfg: HeroLO = null;
		for (let i = 1; i < 7 && curCfg; i++) {
			let creepStr = curCfg["creep" + i];
			if (creepStr) {
				creepStr = JSON.parse(creepStr);
				if (CreepLO.get(creepStr[0])) {
					heroCfg = HeroLO.get(CreepLO.get(creepStr[0]).heroId);
				}
			}
		}

		if (heroCfg) {
			let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
			this.model.source = heroDataLoader.model;
			this.boss_name_lb.string = HeroModule.Ins.getHeroNameFromLo(heroCfg);
		}

		// 次数消耗配置
		let itemCostEntity = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, this.CostItemCode);
		let costTimeCfg: [number, number] = JSON.parse(ConstLO.get("GuildFortressInitTimes").constValue);
		if (this._module.guildTranscriptInfo.purchasedNum > 0) {
			let battleTime = costTimeCfg[0] + (this._module.guildTranscriptInfo.purchasedNum - this._module.guildTranscriptInfo.num);
			let allTime = costTimeCfg[0] + costTimeCfg[1] + itemCostEntity.hasNum;
			this.challenge_btn.label.string = i18n`${battleTime}/${allTime}`;
		} else {
			let battleTime = Mathf.clamp(costTimeCfg[0] - this._module.guildTranscriptInfo.num, 0, Number.MAX_VALUE);
			let allTime = costTimeCfg[0] + costTimeCfg[1] + itemCostEntity.hasNum;
			this.challenge_btn.label.string = i18n`${battleTime}/${allTime}`;
		}

		// 按钮
		// if (this._module.guildTranscriptInfo.purchasedNum <= costTimeCfg[1] || this._module.guildTranscriptInfo.num > 0) {
		// 	if (this._module.guildTranscriptInfo.num > 0 && this._module.guildTranscriptInfo.purchasedNum == 0) {
		// 		this.challenge_btn.costIcon.node.active = false;
		// 		this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xffffff);
		// 		this.challenge_btn.costNum.string = "免费";
		// 	} else if (this._module.guildTranscriptInfo.num <= 0 && this._module.guildTranscriptInfo.purchasedNum >= costTimeCfg[1]) {
		// 	} else {
		// 		let costCfg = this.buyTimeCostCfg.getValue(this._module.guildTranscriptInfo.purchasedNum + 1);
		// 		if (costCfg) {
		// 			let costList = costCfg.costs;
		// 			let costEntity = costList.entites.get(0);
		// 			this.challenge_btn.costIcon.node.active = true;
		// 			this.challenge_btn.costIcon.source = costEntity.icon;
		// 			this.challenge_btn.costNum.string = costEntity.num + "";
		// 			if (EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], false)) {
		// 				this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xffffff);
		// 			} else {
		// 				this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xff0000);
		// 			}
		// 		} else {
		// 			this.challenge_btn.costNode.active = false;
		// 		}
		// 	}
		// } else {
		// 	this.challenge_btn.costIcon.node.active = false;
		// 	this.challenge_btn.costNum.string = "挑战次数不足";
		// }

		if (this._module.guildTranscriptInfo.purchasedNum == 0) {
			if (this._module.guildTranscriptInfo.num > 0) {
				this.challenge_btn.costIcon.node.active = false;
				// this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0x2a2a36);
				this.challenge_btn.costNum.string = i18n("免费");
			} else {
				let costCfg = this.buyTimeCostCfg.getValue(this._module.guildTranscriptInfo.purchasedNum + 1);
				let costList = costCfg.costs;
				let costEntity = costList.entites.get(0);
				this.challenge_btn.costIcon.node.active = true;
				this.challenge_btn.costIcon.source = costEntity.icon;
				this.challenge_btn.costNum.string = costEntity.num + "";
				if (EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], false)) {
					// this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0x2a2a36);
				} else {
					// this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xff0000);
				}
			}
		} else if (this._module.guildTranscriptInfo.purchasedNum < costTimeCfg[1]) {
			if (this._module.guildTranscriptInfo.num > 0) {
				this.challenge_btn.costIcon.node.active = false;
				this.challenge_btn.costNum.string = i18n("继续挑战");
			} else {
				let costCfg = this.buyTimeCostCfg.getValue(this._module.guildTranscriptInfo.purchasedNum + 1);
				let costList = costCfg.costs;
				let costEntity = costList.entites.get(0);
				this.challenge_btn.costIcon.node.active = true;
				this.challenge_btn.costIcon.source = costEntity.icon;
				this.challenge_btn.costNum.string = costEntity.num + "";
				if (EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]], false)) {
					this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xffffff);
				} else {
					this.challenge_btn.costNum.node.color = ColorUtils.hexToCCColor(0xff0000);
				}
			}
		} else if (itemCostEntity.hasNum > 0) {
			this.challenge_btn.costIcon.node.active = true;
			this.challenge_btn.costIcon.source = itemCostEntity.icon;
			this.challenge_btn.costNum.string = itemCostEntity.hasNum + "";
		} else {
			if (this._module.guildTranscriptInfo.num > 0) {
				this.challenge_btn.costIcon.node.active = false;
				this.challenge_btn.costNum.string = i18n("继续挑战");
			} else {
				this.challenge_btn.costIcon.node.active = false;
				this.challenge_btn.costNum.string = i18n("挑战次数不足");
			}
		}

		if (this._module.guildTranscriptInfo.killedId == curCfg.id || (this._module.guildTranscriptInfo.purchasedNum >= costTimeCfg[1] && this._module.guildTranscriptInfo.num <= 0 && itemCostEntity.hasNum == 0)) {
			UIUtils.setGrey(this.challenge_btn.node, true);
		} else {
			UIUtils.setGrey(this.challenge_btn.node, false);
		}
	}

	/**
	 * 刷新boss列表
	 */
	private _updateRankList(isFetch: boolean = false) {
		let curCfg: GuildTranscriptLO = this._module.isLastBossKilled() ? GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1) : this._module.getCurBossCfg();

		let callback = (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => {
			let dataProvider: GuildTranscriptRankItemVo[] = [];
			bossInfo?.killInfo?.forEach((info: GuildTranscriptKillInfo_GuildTranscript_S2C, rank: number) => {
				let vo = new GuildTranscriptRankItemVo();
				vo.baseInfo = info.baseInfo;
				vo.num = info.num;
				vo.rank = rank + 1;
				dataProvider.push(vo);
			});

			this.rank_list.dataProvider = dataProvider;
		};

		if (isFetch) {
			GuildModule.Ins.fetchGuildTranscriptDate(curCfg.id, callback);
		} else {
			GuildModule.Ins.getGuildTranscriptBossInfoById(curCfg.id, callback);
		}
	}

	private _updateBossInfo() {
		let curCfg: GuildTranscriptLO = this._module.isLastBossKilled() ? GuildTranscriptLO.store.getValueByIndex(GuildTranscriptLO.store.length - 1) : this._module.getCurBossCfg();

		this.blood_pro.init(0, 0);
		this.boss_killed_img.active = false;
		this.my_rank_lb.string = i18n("我的排名：未上榜");
		this.my_damage_lb.string = i18n("总伤害：0");

		GuildModule.Ins.getGuildTranscriptBossInfoById(curCfg.id, (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => {
			let curLife = 0;
			let maxLife = 0;
			bossInfo?.bossLifeInfo?.forEach((creepInfo: GuildTranscriptBossLifeInfo_GuildTranscript_S2C) => {
				curLife += creepInfo.curLife;
				maxLife += creepInfo.maxLife;
			});

			this.blood_pro.maxValue = maxLife;
			this.blood_pro.curValue = curLife;

			if (this._module.isLastBossKilled()) {
				this.boss_killed_img.active = true;
			}

			for (let i = 0, len = bossInfo?.killInfo?.length; i < len; i++) {
				let infoTmp = bossInfo.killInfo.get(i);
				if (infoTmp.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
					this.my_rank_lb.string = i18n`我的排名：${i + 1}名`;
					this.my_damage_lb.string = i18n`总伤害：${NumberFormatUtils.formatNumStyle1(infoTmp.num)}`;
					break;
				}
			}
		});
	}

	private _clearChallengeBtnTimer() {
		if (this._challengeBtnTimer > 0) {
			TimeMgr.Ins.remove(this._challengeBtnTimer);
			this._challengeBtnTimer = 0;
		}
	}

	protected onClose(): void {
		this._clearChallengeBtnTimer();
		super.onClose();
	}

}
