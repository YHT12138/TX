import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ListView } from "../../component/ui/list/ListView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { DailyFortressTabComp } from "./components/DailyFortressTabComp";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { DailyFortressStageCompVo } from "./vos/DailyFortressStageCompVo";
import { DailyFortressStageComp } from "./components/DailyFortressStageComp";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { DailyFortressChapterLO } from "../../config/DailyFortressChapterLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { DailyFortressTabCompVo } from "./vos/DailyFortressTabCompVo";
import { DailyFortressStageLO } from "../../config/DailyFortressStageLO";
import { DailyFortressModule } from "./DailyFortressModule";
import { BattleMgr } from "../battle/BattleMgr";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { DailyFortressEventType } from "./types/DailyFortressEventType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { UIMgr } from "../../core/manager/UIMgr";
import { Challenge_DailyFortress_C2S, Sweep_DailyFortress_C2S } from "../../proxy/proto/DailyFortressProto";
import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { GameSprite } from "../../extension/game/GameSprite";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { GameSpine } from "../../extension/game/GameSpine";
import { HangUpModule } from "../hangup/HangUpModule";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { ConstLO } from "../../config/ConstLO";
import { CommonModule } from "../common/CommonModule";
import { List } from "../../extension/basecore/List";
import { TimeMgr } from "../../extension/time/TimeMgr";
import UIAnimationScale from "../../extension/view/animations/UIAnimationScale";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { ActivityModule } from "../activity/ActivityModule";
import { ShopMgr } from "../shop/ShopMgr";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleVo } from "../battle/vos/BattleVo";
import { BattleFormationComponent } from "../battleFormation/components/BattleFormationComponent";
import { NoticeMgr } from "../notice/NoticeMgr";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { NoticeType } from "../notice/NoticeType";
import { ActivityConfig } from "../activity/ActivityConfig";
import { GameLabel } from "../../extension/game/GameLabel";
import { RoleSpine } from "../../extension/game/RoleSpine";

@RefClass
export class DailyFortressMainView extends BaseView {
	private tab_list: ListView;
	private stage_list: ScrollerListComponent<DailyFortressStageCompVo>;
	private help_btn: CommonButtonComponent;
	private back_btn: CommonButtonComponent;
	private buyIcon: GameSprite;
	private buyTimes: cc.Label;
	private btn_add: CommonButtonComponent;
	private go_shop_btn: CommonButtonComponent;
	private res_icon: GameSprite;
	private res_lb: cc.Label;
	private _battleFormationComponent: BattleFormationComponent;
	private _btnAct: CommonButtonComponent;

	// 当前选中的章节
	private _curSelectChapter: DailyFortressChapterLO = undefined;
	//
	private _module: DailyFortressModule = DailyFortressModule.Ins;
	// 成就任务等级奖励缓存库
	private _clientRewardCacheStore: List<SClientReward_GameDef_S2C> = new List<SClientReward_GameDef_S2C>();
	// 选中的章节最新通过的一关
	private _newlyStageCode: number = -1;

	constructor() {
		super();
		this.skinName = "daily_fortress/prefabs/daily_fortress_main_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.tab_list = this.ResBase.getComponent("tab_list", ListView);
		this.tab_list.setItemComponent(DailyFortressTabComp);
		this.stage_list = this.ResBase.getComponent("stage_list", ScrollerListComponent);
		this.stage_list.setItemComponent(DailyFortressStageComp);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.buyIcon = this.ResBase.getComponent("buyIcon", GameSprite);
		this.buyTimes = this.ResBase.getComponent("buyTimes", cc.Label);
		this.btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
		this.go_shop_btn = this.ResBase.getComponent("go_shop_btn", CommonButtonComponent);
		this.res_icon = this.ResBase.getComponent("res_icon", GameSprite);
		this.res_lb = this.ResBase.getComponent("res_lb", cc.Label);
		this._battleFormationComponent = this.ResBase.getComponent("battleFormationComponent", BattleFormationComponent);
		// this._battleFormationComponent.moduleId = MODULE_Common_Enum.DailyFortress;
		this._btnAct = this.ResBase.getComponent("btnAct", CommonButtonComponent);
		
		let spine = this.ResBase.getComponent("npc_model", RoleSpine);
		spine.source = "model/GLSML_01/GLSML_01";
	}

	public initRunData(args?: any) {
		super.initRunData(args);

		this._updateTabList();
		this._updateStageList();
		this._updateBattleTime();
		this._moveStageScrollView();
		this._updateResourceBar();
		this._updateActBtn();

		let DailyFortressShowConfig: [number, string, number] = JSON.parse(ConstLO.get("DailyFortressShowConfig").constValue);
		let actCode = DailyFortressShowConfig[0];

		let info = ActivityModule.Ins.getInfo(actCode);
		let data = ActivityModule.Ins.getData(actCode);

		if (!info || !data) {
			this.btn_add.node.active = false;
		} else {
			this.btn_add.node.active = true;
		}

		this._battleFormationComponent.node.active = true;
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.btn_add.addListener(BtnEventType.OnTouchEnd, this._onAddChallengeBtnTouchEndHandler, this);
		this.go_shop_btn.addListener(BtnEventType.OnTouchEnd, this._onGoShopBtnTouchEndHandler, this);
		DailyFortressModule.Ins.addListener(DailyFortressEventType.NewDayInfoUpdate, this._onNewDayInfoUpdateHandler, this);
		DailyFortressModule.Ins.addListener(DailyFortressEventType.CTimesUpdate, this._onCTimesUpdateHandler, this);
		DailyFortressModule.Ins.addListener(DailyFortressEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		DailyFortressModule.Ins.addListener(DailyFortressEventType.SweepRResponse, this._onSweepRResponseHandler, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeDailyFortress, this._onBattleInfoHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeDailyFortress);
		BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);
		this.tab_list.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.DailyFortressWarOrder), this._btnAct.node);
		this._btnAct.addListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);

	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.btn_add.removeListener(BtnEventType.OnTouchEnd, this._onAddChallengeBtnTouchEndHandler, this);
		this.go_shop_btn.removeListener(BtnEventType.OnTouchEnd, this._onGoShopBtnTouchEndHandler, this);
		DailyFortressModule.Ins.removeListener(DailyFortressEventType.NewDayInfoUpdate, this._onNewDayInfoUpdateHandler, this);
		DailyFortressModule.Ins.removeListener(DailyFortressEventType.CTimesUpdate, this._onCTimesUpdateHandler, this);
		DailyFortressModule.Ins.removeListener(DailyFortressEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		DailyFortressModule.Ins.removeListener(DailyFortressEventType.SweepRResponse, this._onSweepRResponseHandler, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeDailyFortress, this._onBattleInfoHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeDailyFortress);
		BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);
		this.tab_list.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.DailyFortressWarOrder));
		this._btnAct.removeListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);

	}

	private _updateActBtn() {
		if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.DailyFortressWarOrder)) {
			this._btnAct.node.active = true;
			let info = ActivityConfig.Ins.getActivityImg(EActivityType_Activity_Enum.DailyFortressWarOrder);
			let icon = "ext_ui/activity/entranceIcon/" + JSON.parse(info.img_icon)[0];
			let text = JSON.parse(info.des_title)[0];
			this._btnAct.getComponent(GameSprite).source = icon;
			this._btnAct.node.children[0].getComponent(GameLabel).string = text;
		}
		else {
			this._btnAct.node.active = false;
		}
	}


	private _onOrderBtnClick(): void {
		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.DailyFortressWarOrder);
	}

	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		this.close();
	}

	/**打开玩法说明 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.DailyFortress,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo);
	}

	/**买次数 */
	private _onAddChallengeBtnTouchEndHandler() {
		this._module.openBuyTimeView();
	}

	private _onGoShopBtnTouchEndHandler() {
		ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeRefresh });
	}

	/**
	 * 跨天数据更新
	 */
	private _onNewDayInfoUpdateHandler() {
		this.initRunData();
	}

	/**
	 * 发起挑战回调
	 * @param target
	 * @param args
	 */
	private _onChallengeRResponseHandler(target: DailyFortressModule, args: [Challenge_DailyFortress_C2S]) {
		this._updateStageList();

		let oldNewlyStageCode = this._newlyStageCode;
		let curNewlyStageCode = this._module.getPassNewlyStageCodeByChapterCode(this._curSelectChapter.code);
		this._newlyStageCode = curNewlyStageCode;

		// 滑动到原来的位置
		let stages: List<number> = this._curSelectChapter.stageL;
		for (let i = 0, len = stages.length; i < len; i++) {
			let stageCode = stages.get(i);
			if (oldNewlyStageCode == stageCode) {
				this.stage_list.scrollToIndex(i, 0.4);
				break;
			}
		}
	}

	private _onSweepRResponseHandler(target: DailyFortressModule, args: [Sweep_DailyFortress_C2S, SClientReward_GameDef_S2C]) {
		let c2s = args[0];
		let clientReward = args[1];

		if (!clientReward) {
			return;
		}

		// 展示奖励界面
		if (UIMgr.Ins.isOpen(CommonRewardView)) {
			this._clientRewardCacheStore.add(clientReward);
		} else {
			EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
		}
	}

	/**
	 * 通用奖励界面关闭回调
	 */
	private _onCloseCommonRewardHadle() {
		this._updateResourceBar();

		if (this._clientRewardCacheStore.length == 0) {
			return;
		}
		let clientReward = this._clientRewardCacheStore.shift();
		EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
	}

	/**
	 * 挑战次数数据更新
	 */
	private _onCTimesUpdateHandler() {
		this._updateBattleTime();
	}

	/**
	 * 战斗来了，进入战斗场景
	 */
	private _onBattleInfoHandler(target: BattleMgr, args: [string]) {
		// 战斗标识
		let uuid = args[0];
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeDailyFortress);
	}

	/**
	 * 战斗界面关闭后
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
		let battleVo: BattleVo = args[0];
		if (battleVo?.battleType != EBattleType_Battle_Enum.EBattleTypeDailyFortress || battleVo?.result != EBattleResult_Battle_Enum.EBattleResultWin) {
			return;
		}

		this._moveStageScrollView(false);
	}

	private _onListItemTouchedHandler(index, selected) {
		let vo: DailyFortressTabCompVo = this.tab_list.dataProvider[index];
		if (this._curSelectChapter.code == vo.cfg.code) {
			return;
		}

		if (this._curSelectChapter) {
			this.tab_list.setItemSelect(vo.index, false);
		}

		this.tab_list.setItemSelect(index, true);

		this._curSelectChapter = vo.cfg;
		this._newlyStageCode = this._module.getPassNewlyStageCodeByChapterCode(this._curSelectChapter.code);

		this._updateStageList();
		this._moveStageScrollView(false);
	}

	/**
	 * 更新顶部tab并且找到当前选中的章节
	 */
	private _updateTabList() {
		this._curSelectChapter = null;

		let dataProvider: DailyFortressTabCompVo[] = [];
		let taday = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = taday.getDay() == 0 ? 7 : taday.getDay();

		DailyFortressChapterLO.store.foreach((code: number, cfg: DailyFortressChapterLO, index: number) => {
			// 组织数据
			let vo = new DailyFortressTabCompVo();
			vo.cfg = cfg;
			vo.curDay = curDay;
			vo.unlock = cfg.weekNumL.indexOf(curDay) != -1;
			vo.index = index;
			dataProvider.push(vo);

			// 找到当前选中的章节
			if (!this._curSelectChapter && cfg.weekNumL.indexOf(curDay) != -1) {
				this._curSelectChapter = cfg;
				vo.isSelect = true;
			} else {
				vo.isSelect = false;
			}
		});

		this.tab_list.dataProvider = dataProvider;
	}

	/**
	 * 更新关卡列表
	 * @returns
	 */
	private _updateStageList() {
		if (!this._curSelectChapter) {
			return;
		}

		let dataProvider: DailyFortressStageCompVo[] = [];

		let stages: List<number> = this._curSelectChapter.stageL;
		let passStagesCode: List<number> = this._module.getPassStagesCodeByChapterCode(this._curSelectChapter.code);
		stages.forEach((stageCode: number, index: number) => {
			let stageCfg = DailyFortressStageLO.get(stageCode);

			let unlock = false;
			if (index == 0) {
				unlock = stageCfg.hangUpSystemId < HangUpModule.Ins.challengeInfo.sectionId;
			} else {
				unlock = stageCfg.hangUpSystemId < HangUpModule.Ins.challengeInfo.sectionId && passStagesCode.indexOf(stages.get(index - 1)) != -1;
			}

			let recommend = false;
			if (unlock && ((index == 0 && passStagesCode.length == 0) || (passStagesCode.indexOf(stages.get(index - 1)) != -1 && passStagesCode.indexOf(stageCfg.code) == -1))) {
				recommend = true;
			}

			let vo = new DailyFortressStageCompVo();
			vo.stageCfg = stageCfg;
			vo.index = index;
			vo.isPass = passStagesCode.indexOf(stageCfg.code) != -1;
			vo.unlock = vo.isPass || unlock;
			vo.chapterCfg = this._curSelectChapter;
			vo.recommend = recommend;

			dataProvider.push(vo);
		});

		this.stage_list.dataProvider = dataProvider;
	}

	/**
	 * 更新挑战次数
	 */
	private _updateBattleTime() {
		let costCfg: PublicBuyCostLO = null;
		for (let i = 0, len = PublicBuyCostLO.store.length; i < len; i++) {
			let cfgTemp = PublicBuyCostLO.get(i);
			if (cfgTemp.type == MODULE_Common_Enum.DailyFortress) {
				costCfg = cfgTemp;
				break;
			}
		}

		if (!costCfg) {
			return;
		}

		let DailyFortressDailyInitTimes = Number(ConstLO.get("DailyFortressDailyInitTimes").constValue);
		let costEntity = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000125);
		this.buyIcon.source = costEntity.icon;
		this.buyTimes.string = `${this._module.cTimes}/${DailyFortressDailyInitTimes}`;
	}

	private _updateResourceBar() {
		let DailyFortressResourceBar: number[] = JSON.parse(ConstLO.get("DailyFortressResourceBar").constValue);
		let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(DailyFortressResourceBar[0], DailyFortressResourceBar[1]);
		this.res_icon.source = loader.icon;
		this.res_lb.string = loader.hasNum + "";
	}

	/**
	 * 移动关卡列表到最新一关
	 * @returns
	 */
	private _moveStageScrollView(wait: boolean = true) {
		if (!this._curSelectChapter) {
			return;
		}

		TimeMgr.Ins.callFew(() => {
			let scrollView = this.stage_list.scrollerView;
			if (scrollView) {
				scrollView.getComponent(cc.Widget).updateAlignment();

				// 计算等待时间
				let waitDt = 0;
				let scrollviewHeight = scrollView.node.height;
				let aniComp = this.stage_list.item.getComponent(UIAnimationScale);
				if (aniComp && wait) {
					waitDt = Math.ceil(scrollviewHeight / this.stage_list.item.height) * aniComp.openDuration;
				}

				TimeMgr.Ins.callLater(waitDt, () => {
					// 找到最新的关卡的下标
					let moveToIndex: number = 0;
					let latestStageCode = this._module.getPassNewlyStageCodeByChapterCode(this._curSelectChapter.code);
					let stages: List<number> = this._curSelectChapter.stageL;
					for (let i = 0, len = stages.length; i < len; i++) {
						let stageCode = stages.get(i);
						if (latestStageCode == stageCode) {
							moveToIndex = i;
							break;
						}
					}

					this.stage_list.scrollToIndex(moveToIndex, 0.4);
				});
			}
		});
	}

	protected onClose() {
		super.onClose();
		if (this._clientRewardCacheStore.length > 0) {
			EntityDataParser.Ins.handleClientRewardAndCost(this._clientRewardCacheStore);
			this._clientRewardCacheStore.clear();
		}

		this._newlyStageCode = -1;
	}
}
