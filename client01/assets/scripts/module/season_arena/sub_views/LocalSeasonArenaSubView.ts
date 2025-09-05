import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SeasonArenaProxy } from "../../../proxy/proxy/SeasonArenaProxy";
import { BattleMgr } from "../../battle/BattleMgr";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { BattleResultView } from "../../battle/view/BattleResultView";
import { BattleVo } from "../../battle/vos/BattleVo";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { SeasonArenaChallengeItem } from "../components/SeasonArenaChallengeItem";
import { SeasonArenaBattleRecordView } from "../SeasonArenaBattleRecordView";
import { SeasonArenaModule } from "../SeasonArenaModule";
import { SeasonArenaType } from "../types/SeasonArenaType";
import { SeasonArenaChallengeItemVo } from "../vos/SeasonArenaChallengeItemVo";

@RefClass
export class LocalSeasonArenaSubView extends BaseView {
	private resourceBar: ResourceBarComponent;
	private player_info_list: ScrollerListComponent<SeasonArenaChallengeItemVo>;
	private reward_detail_Btn: CommonButtonComponent;
	private record_detail_Btn: CommonButtonComponent;
	private refresh_Btn: CommonButtonComponent;
	private help_btn: CommonButtonComponent;
	private rank_btn: CommonButtonComponent;
	private my_ranking_lb: cc.Label;
	private my_power_lb: cc.Label;
	private my_integral_lb: cc.Label;
	private cost_icon: GameSprite;
	private skip_battle_gp: cc.Node;
	private gouzi_icon: cc.Node;
	private _serverArenaOpenRank: cc.Label;

	private _module: SeasonArenaModule = SeasonArenaModule.Ins;
	// 挑战消耗
	private SeasonArenaChallengeCosts: Array<Array<number>>;
	// 可挑战人数
	private _itemNum: number = 6;

	public constructor() {
		super();
		this.skinName = "season_arena/prefabs/view/sub_views/local_season_arena_sub_view";
	}

	public init(root: cc.Node): void {
		super.init(root, false);
		this.resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
		this.player_info_list = this.ResBase.getComponent("player_info_list", ScrollerListComponent);
		this.player_info_list.setItemComponent(SeasonArenaChallengeItem);
		this.reward_detail_Btn = this.ResBase.getComponent("reward_detail_Btn", CommonButtonComponent);
		this.record_detail_Btn = this.ResBase.getComponent("record_detail_Btn", CommonButtonComponent);
		this.refresh_Btn = this.ResBase.getComponent("refresh_Btn", CommonButtonComponent);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.rank_btn = this.ResBase.getComponent("rank_btn", CommonButtonComponent);
		this.my_ranking_lb = this.ResBase.getComponent("my_ranking_lb", cc.Label);
		this.my_power_lb = this.ResBase.getComponent("my_power_lb", cc.Label);
		this.my_integral_lb = this.ResBase.getComponent("my_integral_lb", cc.Label);
		this.cost_icon = this.ResBase.getComponent("cost_icon", GameSprite);
		this.skip_battle_gp = this.ResBase.getNode("skip_battle_gp");
		this.gouzi_icon = this.ResBase.getNode("gouzi_icon");
		this._serverArenaOpenRank = this.ResBase.getComponent("serverArenaOpenRank", cc.Label);

		this.gouzi_icon.active = this._module.isSkipBatle;

		this.SeasonArenaChallengeCosts = JSON.parse(ConstLO.get("SeasonArenaChallengeCosts").constValue);
	}

	public initRunData() {
		super.initRunData();
		this._module.fighting = false;

		SeasonArenaProxy.Ins.GetSeasonArenaInfoRequest([]);

		this._updateRankList();
	}

	protected addEvents() {
		super.addEvents();
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_detail_Btn.addListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this.record_detail_Btn.addListener(BtnEventType.OnTouchEnd, this._onRecordDetailBtnTouchEndHandler, this);
		this.refresh_Btn.addListener(BtnEventType.OnTouchEnd, this._onChallengeBtnTouchEndHandler, this);
		this.skip_battle_gp.on(cc.Node.EventType.TOUCH_END, this._onSkipGpTouchEndHandler, this);
		this.rank_btn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);

		SeasonArenaModule.Ins.addListener(SeasonArenaType.InfoUpdate, this._onInfoUpdateHandler, this);
		SeasonArenaModule.Ins.addListener(SeasonArenaType.ChalListUpdate, this._updateRankList, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeSeasonArena, this._onBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeSeasonArena);
		BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_detail_Btn.removeListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this.record_detail_Btn.removeListener(BtnEventType.OnTouchEnd, this._onRecordDetailBtnTouchEndHandler, this);
		this.refresh_Btn.removeListener(BtnEventType.OnTouchEnd, this._onChallengeBtnTouchEndHandler, this);
		this.skip_battle_gp.off(cc.Node.EventType.TOUCH_END, this._onSkipGpTouchEndHandler, this);
		this.rank_btn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);

		SeasonArenaModule.Ins.removeListener(SeasonArenaType.InfoUpdate, this._onInfoUpdateHandler, this);
		SeasonArenaModule.Ins.removeListener(SeasonArenaType.ChalListUpdate, this._updateRankList, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeSeasonArena, this._onBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeSeasonArena);
		BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);

		this._clear();
	}

	/**打开玩法说明 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.SeasonArena,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	/**
	 * 打开奖励详情
	 */
	private _onRewardDetailBtnTouchEndHandler() {
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "SeasonArenaReward" });
	}

	/**
	 * 打开记录详情
	 */
	private _onRecordDetailBtnTouchEndHandler() {
		UIMgr.Ins.open(SeasonArenaBattleRecordView, UILayerType.View);
	}

	/**
	 * 点击刷新
	 */
	private _onChallengeBtnTouchEndHandler() {
		this.player_info_list.hasPlayAnimation = false;
		SeasonArenaProxy.Ins.RefreshRequest([{ showPop: true }]);
	}

	/**
	 * 玩法信息更新回调
	 */
	private _onInfoUpdateHandler() {
		this._updateRankList();
		this._updateMyselfRankInfo();
		// 挑战消耗资源显示
		this.resourceBar.setData({
			data: this.SeasonArenaChallengeCosts,
			costs: this.SeasonArenaChallengeCosts,
		});
	}

	private _curBattleUuid: string = "";
	/**
	 * 发起挑战回调
	 */
	private _onBattleHandler(target: BattleMgr, args: [string]) {
		// 战斗标识
		let uuid = args[0];
		this._curBattleUuid = uuid;
		if (this._module.isSkipBatle) {
			if (this._module.extInfo?.battleUuid == this._curBattleUuid) {
				UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: this._curBattleUuid });
			}
		} else {
			BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeSeasonArena);
		}
	}

	/**
	 * 战斗界面关闭
	 */
	private _onBattleViewCloseHandler(target: BattleModule, args: [BattleVo]) {
		let vo = args[0];
		if (this._curBattleUuid != vo.uuid) {
			return;
		}
		this._curBattleUuid = "";
		this._module.fighting = false;
		SeasonArenaProxy.Ins.GetBattleRecordRequest([]);
	}

	/**
	 * 点击跳过战斗
	 */
	private _onSkipGpTouchEndHandler() {
		this._module.isSkipBatle = !this._module.isSkipBatle;
		this.gouzi_icon.active = this._module.isSkipBatle;
	}

	private _onRankBtnTouchEndHandler() {
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "SeasonArenaRank" });
	}

	public updateView(args?: any) {
		super.updateView(args);

		// 挑战消耗资源显示
		this.resourceBar.setData({
			data: this.SeasonArenaChallengeCosts,
			costs: this.SeasonArenaChallengeCosts,
		});

		this._serverArenaOpenRank.string = i18n`${ConstLO.get('ServerArenaServerPlayerNum').constValue}名`;
	}

	/**
	 * 从服务端拉取排名信息并更新列表
	 */
	private _updateRankList() {
		if (this._module.chalList) {
			let dataProvider: SeasonArenaChallengeItemVo[] = [];
			for (let i = 0; i < this._itemNum; i++) {
				let chalInfo = this._module.chalList.get(i);
				if (!chalInfo) {
					break;
				}

				let vo: SeasonArenaChallengeItemVo = { constCfg: this.SeasonArenaChallengeCosts, info: chalInfo, index: i };
				dataProvider.push(vo);
			}

			this.player_info_list.dataProvider = dataProvider;
		} else {
			SeasonArenaProxy.Ins.RefreshRequest([]);
		}
	}

	/**
	 * 更新自己的排名信息
	 */
	private _updateMyselfRankInfo() {
		this.my_ranking_lb.string = i18n`我的排名：${this._module.info.rank}`;
		this.my_power_lb.string = i18n`${NumberFormatUtils.formatNumStyle1(PlayerModule.Ins.playerInfo.fightCap)}`;
		this.my_integral_lb.string = this._module.info.grade + "";
		// let costLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this.SeasonArenaChallengeCosts[0][0], this.SeasonArenaChallengeCosts[0][1]);
		// this.cost_icon.source = costLoader.icon;
	}

	protected onClose(): void {
		super.onClose();

		this._clear();
	}

	private _clear(): void {
		this._curBattleUuid = "";
	}
}
