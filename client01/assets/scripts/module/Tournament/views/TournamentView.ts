import { ListView } from "../../../component/ui/list/ListView";

import { HangUpCompetitionEncounterLO } from "../../../config/HangUpCompetitionEncounterLO";
import { HangUpCompetitionInspireLO } from "../../../config/HangUpCompetitionInspireLO";
import { HangUpCompetitionLO } from "../../../config/HangUpCompetitionLO";

import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";

import { BaseView } from "../../../core/view/compoment/BaseView";
import { Json } from "../../../extension/basecore/Json";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EaseType } from "../../../extension/view/types/EaseType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HangUpCompetitionBuff_HangUpCompetition_Enum } from "../../../proxy/proto/HangUpCompetitionProto";
import { BagModule } from "../../bag/BagModule";
import { BattleMgr } from "../../battle/BattleMgr";
import { BattleShellController } from "../../battle/view/BattleShellController";
import { IBattleShellView } from "../../battle/view/IBattleShellView";

import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { TeamFormationModule } from "../../teamFormation/TeamFormationModule";
import { TeamFormationModuleEventType } from "../../teamFormation/TeamFormationModuleEventType";
import { TournamentModule } from "../TournamentModule";
import { TournamentModuleEventType, TournamentStageTimeType } from "../TournamentModuleEventType";
import { TournamentBuffItem, TournamentBuffItemData } from "../items/TournamentBuffItem";
import { InspireMaxView } from "./InspireMaxView";
import { InspireView } from "./InspireView";
import { TourNameFormationView } from "./TourNameFormationView";
import { TourNameRankView } from "./TourNameRankView";
import { TournamentAdvView } from "./TournameAdvView";
import { TournameLevelRewardView } from "./TournameLevelRewardView";


export interface buffTipData {
	name: string;
	value: string;
	icon: string
}

@RefClass
export class TournamentView extends BaseView implements IBattleShellView {

	private _closeBtn: CommonButtonComponent;
	//每日奖励领取按钮
	//当前关卡，当前排名

	//说明，排行榜，奖励
	private _helpBtn: CommonButtonComponent;
	private _rankBtn: CommonButtonComponent;
	private _rewardBtn: CommonButtonComponent;
	//道具显示
	private _resourceBar: ResourceBarComponent;
	//buff
	private _Allbuff: ListView;
	//buff详情
	private _buff_btnTip: GameSprite;
	private _TipLabel: GameLabel;
	//鼓励等级,按钮
	private _hearten_btn: GameButton;
	private _hearten_Level: GameLabel;
	private _insprite_red: GameSprite;
	//倒计时
	private _lb_countdowntime: GameLabel;
	// /** 关卡类型icon */
	// private icons: cc.Node;
	/** 第几关文本 */
	private lb_wave_name: cc.Label;
	private lb_wave: cc.Label;
	/** 战力文本 */
	private lb_fightcap: cc.Label;
	/** 任务奖励 */
	private btn_reward: GameButton;
	/**显示获得buff的飘字 */
	private _buff_Tip: GameSprite;
	private _lb_buff_name: GameLabel;
	private _lb_buff_value: GameLabel;
	private buffTip_pos: cc.Vec3;

	private lb_reward: cc.Label;
	private lb_reward_level: cc.Label;

	private node_cup_red: GameSprite;

	private iconAdd: cc.Node;
	private iconAdd_label: cc.Label;

	/** 战斗挂的节点 */
	private _battle_layer: cc.Node;


	private _pro_battle_2: cc.Node;

	private _formationBtn: CommonButtonComponent;
	private _advBtn: GameButton;


	private _shellController: BattleShellController;

	private timeouts: number;
	private countDownTime: number;

	public constructor() {
		super();
		this.skinName = "Tournament/prefabs/views/TournamentView";

	}

	public init(root: cc.Node): void {
		super.init(root);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

		this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
		this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
		this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);

		this.iconAdd = this.ResBase.getNode("gp_addPanel");
		this.iconAdd_label = this.ResBase.getComponent("lb_addcoin", cc.Label);



		this._resourceBar = this.ResBase.getComponent<ResourceBarComponent>("resourceBar", ResourceBarComponent);

		this._Allbuff = this.ResBase.getComponent("Allbuff", ListView);
		this._Allbuff.setItemComponent(TournamentBuffItem);
		this._buff_btnTip = this.ResBase.getComponent("buff_btnTip", GameSprite);
		if (this._buff_btnTip) {
			this._buff_btnTip.node.active = false;
		}
		this._TipLabel = this.ResBase.getComponent("TipLabel", GameLabel);

		this._hearten_btn = this.ResBase.getComponent("hearten_btn", GameButton);
		this._hearten_Level = this.ResBase.getComponent("hearten_Level", GameLabel);
		this._insprite_red = this.ResBase.getComponent("insprite_red", GameSprite);
		if (this._insprite_red) {
			this._insprite_red.node.active = false;
		}

		this._lb_countdowntime = this.ResBase.getComponent("lb_countdowntime", GameLabel);

		// this.icons = this.ResBase.getNode("icons");
		this._battle_layer = this.ResBase.getNode("battle_layer");

		this.lb_wave_name = this.ResBase.getComponent("lb_wave_name", cc.Label);
		this.lb_wave = this.ResBase.getComponent("lb_wave", cc.Label);
		this.lb_fightcap = this.ResBase.getComponent("lb_fightcap", cc.Label);

		this.btn_reward = this.ResBase.getComponent("node_reward", GameButton);
		this._buff_Tip = this.ResBase.getComponent("buff_Tip", GameSprite);
		if (this._buff_Tip) {
			this._buff_Tip.node.active = false;
			this.buffTip_pos = this._buff_Tip.node.position;
		}
		this._lb_buff_name = this.ResBase.getComponent("lb_buff_name", GameLabel);
		this._lb_buff_value = this.ResBase.getComponent("lb_buff_value", GameLabel);

		this.lb_reward = this.ResBase.getComponent("lb_reward", cc.Label);
		this.lb_reward_level = this.ResBase.getComponent("lb_reward_level", cc.Label);



		this.node_cup_red = this.ResBase.getComponent("img_cup_red", GameSprite);

		this.resetAddCoinPanel();

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
		this._shellController = new BattleShellController(runtime);

		this._pro_battle_2 = this.ResBase.getNode("pro_battle_2");

		this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);
		this._advBtn = this.ResBase.getComponent("advBtn", GameButton);

	}

	public initRunData(args?: any): void {
		super.initRunData(args);
		//本赛季第一次进来要更新
		TournamentModule.Ins.saveAdvTimer(false);
		if (this._buff_btnTip) {
			this._buff_btnTip.node.active = false;
		}
		this._updateAdvBtn();
	}

	private _updateAdvBtn() {
		this._advBtn.node.active = TournamentModule.Ins.getAdvBtnCanShow();
	}

	public updateView(args: any) {
		super.updateView(args);

		this.barItem();
		this.updateInspire();
		this.updateBuff();
	}

	protected addEvents(): void {
		this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.closeView, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.BattleStart, this.battleStart, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.BattleEnd, this.battleEnd, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.ChallengeInfoUpdate, this.challagenInfoUpdate, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.updateInspireLevel, this.updateInspire, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.updateBuffList, this.updateBuff, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.showBuffTip, this.showBuffTip, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.CollectCoin, this.onCollectCoinEvent, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.updateAdvBtn, this._updateAdvBtn, this);



		this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
		this._rankBtn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this._rewardBtn.addListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this._hearten_btn.addListener(BtnEventType.OnTouchEnd, this.heartenBtn, this);
		this.btn_reward.addListener(BtnEventType.OnTouchTap, this.getSectionReward, this);
		PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerFightUpdate, this.updateFightCap, this);

		TeamFormationModule.Ins.addListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this.updateFightCap, this);


		this._formationBtn.addListener(BtnEventType.OnTouchEnd, this._formationFun, this);
		this._advBtn.addListener(BtnEventType.OnTouchEnd, this._advFun, this);


		let cur = HangUpCompetitionInspireLO.get(1);
		let CostConfig = Json.parse(cur.costs);
		//消耗道具的code
		let costCode = CostConfig[0][1];
		BagModule.Ins.addItemListen(costCode, this.barItem, this);

		this.challagenInfoUpdate();
		this.updateFightCap();

		this.clearTimeout();
		this.timeouts = TimeMgr.Ins.callFew(() => {
			this._shellController.link(this, this._battle_layer);
			this.clearTimeout();
		});

		//倒计时
		this.clearCountDownTime();
		this.countDownTime = TimeMgr.Ins.callInterval(1, () => {
			let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
			let matchEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);
			this._lb_countdowntime.string = i18n(this._getTimeFormat((matchEndTime.getTime() - curDate.getTime()) / 1000))
		});

		TournamentModule.Ins.showOfflineRewardView();

	}

	protected removeEvents(): void {
		this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.closeView, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.BattleStart, this.battleStart, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.BattleEnd, this.battleEnd, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.ChallengeInfoUpdate, this.challagenInfoUpdate, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.updateInspireLevel, this.updateInspire, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.updateBuffList, this.updateBuff, this)
		TournamentModule.Ins.removeListener(TournamentModuleEventType.showBuffTip, this.showBuffTip, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.CollectCoin, this.onCollectCoinEvent, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.updateAdvBtn, this._updateAdvBtn, this);


		this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
		this._rankBtn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this._rewardBtn.removeListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this._hearten_btn.removeListener(BtnEventType.OnTouchEnd, this.heartenBtn, this);
		this.btn_reward.removeListener(BtnEventType.OnTouchTap, this.getSectionReward, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerFightUpdate, this.updateFightCap, this);

		TeamFormationModule.Ins.removeListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this.updateFightCap, this);



		this._formationBtn.removeListener(BtnEventType.OnTouchEnd, this._formationFun, this);
		this._advBtn.removeListener(BtnEventType.OnTouchEnd, this._advFun, this);

		let cur = HangUpCompetitionInspireLO.get(1);
		let CostConfig = Json.parse(cur.costs);
		//消耗道具的code
		let costCode = CostConfig[0][1];
		BagModule.Ins.removeItemListen(costCode, this.barItem, this);

		this.clearTimeout();
		this._shellController.unlink(this, BattleMgr.Ins.liveRoot);


		this.clearCountDownTime();
		this.clearBuffTip();
	}

	private _formationFun() {

		UIMgr.Ins.open(TourNameFormationView, UILayerType.View);
	}

	private _advFun() {

		UIMgr.Ins.open(TournamentAdvView, UILayerType.View);
	}



	private buffTipTime: number;

	/**显示buff详情 */
	private buffBtnTip(info: TournamentBuffItemData) {
		this.clearBuffTip();
		this._buff_btnTip.node.active = true;
		let str = info.buffDes;
		if (info.timeout) {
			let leftTime = info.timeout - TimerManager.Ins.getServerTime(false);
			let c = TimerManager.Ins.getFormatBySecond2(leftTime);
			str = `${str},剩余${c}`;
		}
		this._TipLabel.string = str;
		this.buffTipTime = TimeMgr.Ins.callLater(3, () => {
			this._buff_btnTip.node.active = false;
			this.clearBuffTip();
		});

	}

	private clearBuffTip() {
		if (this.buffTipTime) {
			TimeMgr.Ins.remove(this.buffTipTime);
			this.buffTipTime = 0;
		}
	}

	private clearTimeout() {
		if (this.timeouts) {
			TimeMgr.Ins.remove(this.timeouts);
			this.timeouts = 0;
		}
	}
	private clearCountDownTime() {
		if (this.countDownTime) {
			TimeMgr.Ins.remove(this.countDownTime);
			this.countDownTime = 0;
		}
	}

	private battleStart() {
		this._shellController.start()
	}

	private battleEnd() {
		// this._shellController.resetView()
	}

	public destroy(): void {
		if (this._shellController) {
			this._shellController.clear(false);
		}
		this._shellController = undefined
		super.destroy();
	}

	public getBattleRoleWorldPos() {
		let rolePos = cc.v2(TournamentModule.Ins.rolePos);
		let newPos = this._battle_layer.convertToWorldSpaceAR(rolePos);
		return newPos
	}

	private _fightCap: number = -1;
	private updateFightCap() {

		let team = TeamFormationModule.Ins.getTeamInfoByModuleId(MODULE_Common_Enum.HangUpCompetition);

		let fightcap = team?.fightCap ?? undefined;
		if (!fightcap) {
			fightcap = PlayerModule.Ins.playerInfo.fightCap;
		}
		if (this._fightCap != fightcap) {
			this._fightCap = fightcap;
			this.lb_fightcap.string = i18n`${NumberFormatUtils.formatNumStyle1(this._fightCap)}`;
		}
	}



	private _update_pro_battle_2(cur: number, max: number) {
		max = max - 1
		if (max > 6) max = 6;
		let x = -45;
		let w = 108;
		let span = w / max
		for (let i = 0; i < 6; i++) {
			if (i + 1 > max) {
				this._pro_battle_2.children[i].active = false;
			}
			else {
				this._pro_battle_2.children[i].active = true;
				if (i + 1 < cur) {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian4';
				}
				else if (i + 1 == cur) {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian3';
				}
				else {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian';
				}
				let newX = x + span * i;
				this._pro_battle_2.children[i].x = newX
			}
		}
	}

	private challagenInfoUpdate() {

		let info = TournamentModule.Ins.challengeInfo;
		if (!info) return;
		this.lb_wave_name.string = i18n`第${info.sectionId}关`;
		let hcfg = HangUpCompetitionLO.get(info.sectionId);
		this.lb_wave.string = `${info.round}/${hcfg.round.length}`

		this._update_pro_battle_2(info.round, hcfg.round.length)

		//解锁关卡
		let nextRewardSectionID = TournamentModule.Ins.getMinCanProxyId();
		if (nextRewardSectionID != 999999) {
			this.lb_reward_level.string = `${nextRewardSectionID}`
			this.lb_reward.string = i18n`可领取`
			this.node_cup_red.node.active = true;
		} else {
			//没有可领取的东西；
			let min = TournamentModule.Ins.getMinUnPassRewId();
			if (min != 999999) {
				this.lb_reward_level.string = String(min);
				this.lb_reward.string = i18n`未通过`;
			}
			else {
				this.lb_reward_level.string = '';
				this.lb_reward.string = ``;
			}
			this.node_cup_red.node.active = false;
		}
	}

	private getSectionReward() {

		UIMgr.Ins.open(TournameLevelRewardView, UILayerType.View)

	}

	public closeView() {
		if (CommonModule.Ins.state == MODULE_Common_Enum.Risk) {
			// 从挂机界面进来就回到挂机界面
			CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		} else {
			CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		}
		this.close();
	}

	public onBtnHelpTap() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.HangUpCompetition,
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		}
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
	}

	//鼓励按钮
	public heartenBtn() {
		let curLev = TournamentModule.Ins.InspireInfo.level;
		let maxLev = HangUpCompetitionInspireLO.store.length;
		if (curLev < maxLev) {
			UIMgr.Ins.open(InspireView, UILayerType.View);
		}
		else {
			UIMgr.Ins.open(InspireMaxView, UILayerType.View);
		}

	}

	/** 更新buff */
	private updateBuff() {
		let bufflist = TournamentModule.Ins.BuffInfos;
		let dataLists: TournamentBuffItemData[] = [];
		if (!bufflist) {
			this._Allbuff.dataProvider = dataLists;
			return
		};
		let cur = TimerManager.Ins.getServerTime(false);
		let buffTime = 0;
		for (let i = 0; i < bufflist.length; i++) {
			let buffDes = "";
			let buffId = bufflist[i].id;
			buffTime = bufflist[i].endDt;
			if (cur >= buffTime) continue;
			let buff_use = this.getbuffDesById(buffId);
			let icon = buff_use.icon;
			buffDes = `${buff_use.name}${buff_use.value}`;

			let data: TournamentBuffItemData = {
				buffid: buffId,
				icon: icon,
				buffDes: buffDes,
				timeout: buffTime,
				clickFun: this.buffBtnTip.bind(this),
				buffEndFun: this.updateBuff.bind(this)
			}
			dataLists.push(data);
		}

		this._Allbuff.dataProvider = dataLists;
		this._updateAdvBtn();
	}

	/** 更新鼓舞相关 */
	public updateInspire() {
		let level = 0;
		if (TournamentModule.Ins.InspireInfo) {
			level = TournamentModule.Ins.InspireInfo.level;
		}
		this._hearten_Level.string = `Lv.${level}`;

		let red = TournamentModule.Ins.checkInsprieRed();
		this._insprite_red.node.active = red;

	}

	/** 显示道具 */
	private barItem() {
		let cur = HangUpCompetitionInspireLO.get(1);
		let CostConfig = Json.parse(cur.costs);
		//消耗道具的code
		let costCode = CostConfig[0][1];
		let lst = [
			[EEntityType_Common_Enum.EEntityTypeItem, costCode],
			//[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
			//[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeGold, true],
		];
		this._resourceBar.setData({
			data: lst,
			gap: 35
		});
		let red = TournamentModule.Ins.checkInsprieRed();
		this._insprite_red.node.active = red;
	}

	/** 打开排行榜*/
	private _onRankBtnTouchEndHandler() {

		UIMgr.Ins.open(TourNameRankView, UILayerType.View);
		// UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "TournamentRank" });
	}

	/** 打开奖励详情*/
	private _onRewardDetailBtnTouchEndHandler() {
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "TournamentReward" });
	}

	/** buff飘字 */
	public showBuffTip() {
		let buffid = TournamentModule.Ins.Buffpedid;
		if (!buffid) return;
		let buffDes: buffTipData = this.getbuffDesById(buffid);
		if (this._buff_Tip && this.buffTip_pos) {
			this._lb_buff_name.string = buffDes.name;
			this._lb_buff_value.string = buffDes.value;

			cc.Tween.stopAllByTarget(this._buff_Tip.node);
			this._buff_Tip.node.position = this.buffTip_pos;
			this._buff_Tip.node.active = true;
			cc.tween(this._buff_Tip.node)
				.to(0.5, { y: this.buffTip_pos.y + 100 })
				.delay(0.5)
				.call(() => {
					this._buff_Tip.node.active = false;
				})
				.start()
		}
	}

	public getbuffDesById(buffid: number): buffTipData {
		let buff = HangUpCompetitionEncounterLO.get(buffid);
		let buffConfig = Json.parse(buff.effect);
		let buffDes = "";
		let attrName = "";
		let icon = '';
		if (buff.buffType == HangUpCompetitionBuff_HangUpCompetition_Enum.Attr) {
			let attr = buffConfig[0];
			attrName = i18n`全属性提升`;
			buffDes = `${GeneralConfig.getAttrValue(attr[0], attr[1])}%`;
			icon = `Tournament/new_ui/auto/common_skill_gw_01.png`;
		}
		else if (buff.buffType == HangUpCompetitionBuff_HangUpCompetition_Enum.Profit) {
			attrName = i18n`关卡奖励提升`;
			buffDes = `${buffConfig[0] / 1000 * 100}%`;
			icon = `Tournament/new_ui/auto/common_skill_gw_02.png`;
		}
		let data: buffTipData = {
			name: attrName,
			value: buffDes,
			icon: icon
		}
		return data;
	}

	private onCollectCoinEvent(target, params: any[]) {
		let isShow = params[0];
		if (isShow == 1) {
			let showNum = params[1] || 0;
			this.openAddPanel(showNum);
		} else {
			this.closeAddPanel();
		}
	}

	private rewardNum = 0;
	private resetAddCoinPanel() {
		this.rewardNum = 0;
		this.iconAdd.position = cc.v3(0, 40);
		this.iconAdd.stopAllActions();
		this.iconAdd.scale = 0;
		this.iconAdd_label.node.active = false;
		// this.iconAdd.active = false;
	}

	private closeAddPanel() {
		cc.tween(this.iconAdd)
			.to(0.5, { y: 40, scale: 0 }, { easing: EaseUtils.GetEaseFun(EaseType.InCirc) })
			.call(() => { this.iconAdd_label.node.active = false })
			.start();
		this.rewardNum = 0;
	}

	private checkClose() {
		let round = TournamentModule.Ins.challengeInfo.round || 0;
		if (round == 1) {
			this.closeAddPanel()
		}
	}

	private openAddPanel(iconWillAdd) {
		let newNum = this.rewardNum + iconWillAdd;
		this.iconAdd_label.string = `+${newNum}`
		if (this.rewardNum <= 0) {
			//展开
			this.iconAdd_label.node.active = true;

			//CFC_TODO
			this.iconAdd_label.node.active = false;
			this.iconAdd.position = cc.v3(0, 40);
			this.iconAdd.scale = 0;
			cc.tween(this.iconAdd)
				.to(0.2, { y: 0, scale: 1 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.call(() => {
					this.checkClose()
				})
				.start();
		} else {
			//抖动
			cc.tween(this.iconAdd)
				.to(0.1, { scaleX: 1.2, scaleY: 0.8 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.to(0.1, { scaleX: 1, scaleY: 1 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.call(() => {
					this.checkClose()
				})
				.start();
		}
		this.rewardNum = newNum;
	}


	/**
	* 获取格式化时间字符串
	* @param leftTime
	* @returns
	*/
	private _getTimeFormat(leftTime: number) {
		let timeStr = "";
		// 大于24小时 -> xx天xx小时
		// 小于等于24小时 -> xx:xx:xx
		if (leftTime > 86400) {
			timeStr = TimerManager.Ins.getFormatBySecond2(leftTime);
		} else {
			timeStr = TimerManager.Ins.getFormatBySecond1(leftTime);
		}
		return timeStr;
	}

	onStartLoadResources(): void { }
	onFinishLoadResources(): void { }
	onBattleFrameShow(): void { }
	onBattleFrameHide(): void { }


}
