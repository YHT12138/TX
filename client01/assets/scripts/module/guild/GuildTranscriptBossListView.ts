import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildModule } from "./GuildModule";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GuildTranscriptBossInfoItemVo } from "./vos/GuildTranscriptBossInfoItemVo";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildTranscriptLO } from "../../config/GuildTranscriptLO";
import { GuildModuleEventType } from "./types/GuildModuleEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { BattleVo } from "../battle/vos/BattleVo";
import { GuildTranscriptBossInfoItem } from "./component/GuildTranscriptBossInfoItem";
import { TimeMgr } from "../../extension/time/TimeMgr";

@RefClass
export class GuildTranscriptBossListView extends GuildBasePanel {
	private boss_list: ScrollerListComponent<GuildTranscriptBossInfoItemVo>;
	private back_btn: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;
	// 记录打完boss后的奖励
	private _clientReward: SClientReward_GameDef_S2C = undefined;
	// 记录最新的战报id
	private _battleUuid: string = "";

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildTranscriptBossListView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.boss_list = this.ResBase.getComponent("boss_list", ScrollerListComponent);
		this.boss_list.setItemComponent(GuildTranscriptBossInfoItem);
	}

	public initRunData() {
		super.initRunData();
		this._updateBossList();
		this._updateInfo();
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.ChallengeGuildTranscriptRResponse, this._onChallengeGuildTranscriptRResponseHandler, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeGuildTranscript, this._onBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);
		BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptBossInfoUpdate, this._onGuildTranscriptBossInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildTranscriptInfoUpdate, this._onGuildTranscriptInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.ChallengeGuildTranscriptRResponse, this._onChallengeGuildTranscriptRResponseHandler, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeGuildTranscript, this._onBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeGuildTranscript);
		BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	/**
	 * boss数据更新
	 */
	private _onGuildTranscriptBossInfoUpdateHandler() {
		this._updateBossList();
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

	public updateView(args: any) {
		super.updateView(args);
	}

	/**
	 * 更新基本信息
	 */
	private _updateInfo() {}

	/**
	 * 刷新boss列表
	 */
	private _updateBossList() {
		let dataProvider: GuildTranscriptBossInfoItemVo[] = [];
		let curbossIndex = 0;
		GuildTranscriptLO.store.foreach((id: number, cfg: GuildTranscriptLO, index: number) => {
			let vo = new GuildTranscriptBossInfoItemVo();
			vo.cfg = cfg;
			dataProvider.push(vo);

			if (GuildModule.Ins.guildTranscriptInfo.killedId + 1 == cfg.id) {
				curbossIndex = index;
			}
		});

		this.boss_list.dataProvider = dataProvider;

		TimeMgr.Ins.callLater(0.2, () => {
			this.boss_list.scrollToIndex(curbossIndex, 1);
		});
	}
}
