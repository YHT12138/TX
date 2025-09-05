/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:07
 * @LastEditors: yf
 * @LastEditTime: 2023-07-19 11:48:02
 */
import { AgentConfig, HostType } from "../../AgentConfig";
import { ModuleOpenLO } from "../../config/ModuleOpenLO";
import { UnlockLO } from "../../config/UnlockLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { GameMgr } from "../../core/manager/GameMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { ExclusiveGroup, UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { CacheInfo_LoginGame_S2C, GetLoginGameCommonInfoR_LoginGame_S2C } from "../../proxy/proto/LoginGameProto";
import { BagModule } from "../bag/BagModule";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleReplayView } from "../battle/view/BattleReplayView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { GashaponModule } from "../gasha/GashaponModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { HeroEquipModule } from "../heroEquip/HeroEquipModule";
import { MainView } from "../main/MainView";
import { NetRecontentView, NetRecontentViewVo } from "../net/NetRecontentView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeOrder } from "../notice/NoticeOrder";
import { NoticeType } from "../notice/NoticeType";
import { QualifyingModule } from "../qualifying/QualifyingModule";
import { SummonerModule } from "../summoner/SummonerModule";
import { TaskModule } from "../task/TaskModule";
import { AdvtureMenuState } from "./states/AdvtureMenuState";
import { BagMenuState } from "./states/BagMenuState";
import { CampaignMenuState } from "./states/CampaignMenuState";
import { CrystalMenuState } from "./states/CrystalMenuState";
import { EquipmentMenuState } from "./states/EquipmentMenuState";
import { HeroMenuState } from "./states/HeroMenuState";
import { IMenuState } from "./states/IMenuState";
import { CommonModuleEventType } from "./types/CommonModuleEventType";
import { MutuallyExclusiveViewOrder } from "./types/MutuallyExclusiveViewOrder";
import { OrderCommendType } from "./types/OrderCommendType";
import { AnnouncementPanel, AnnouncementPanelType } from "./view/AnnouncementPanel";
import { CommonSellRewardView, ICommonSellRewardViewData } from "./view/CommonSellRewardView";
import { CommonTipsDialog, ICommonTipsDialogData } from "./view/CommonTipsDialog";
import { ModuleOpenView } from "./view/ModuleOpenView";


type AnnouncementDataType = {
	editTime: number,
	titles: string[],
	imgs: string[],
	contents: string[],
	cacheTime?: number
}



@RefClass
@MVCRegister
export class CommonModule extends BaseModule<CommonModuleEventType> {
	private static _instance: CommonModule;
	public static get Ins(): CommonModule {
		if (!this._instance) {
			this._instance = new CommonModule();
		}

		return CommonModule._instance;
	}

	private waitToShowModule_old: Dictionary<string, ModuleOpenLO[]> = new Dictionary();
	private waitToShowModule: Dictionary<string, ModuleOpenLO[]> = new Dictionary();
	private initMap = {};

	private _state: MODULE_Common_Enum = 0;

	private _orderCommendDic: Dictionary<
		OrderCommendType,
		{
			block: boolean; //屏蔽
			dirty: boolean;
			list: List<{
				order: number; //小的优先
				judgeFunc: () => boolean;
				judgeFuncThisObj: any;
				commendFunc: () => any;
				commendFuncThisObj: any;
			}>;
		}
	> = new Dictionary();

	private _stateDic: Dictionary<MODULE_Common_Enum, IMenuState> = new Dictionary<MODULE_Common_Enum, IMenuState>();
	private _defaultState: MODULE_Common_Enum = MODULE_Common_Enum.Risk;
	private _serverLocalStorage: Dictionary<string, CacheInfo_LoginGame_S2C> = new Dictionary<string, CacheInfo_LoginGame_S2C>();
	public isSkipBattleBtn: boolean = false;


	public channelAnnouncement: AnnouncementDataType = null
	public gameAnnouncement: AnnouncementDataType = null


	/**
	 * @description: 切换状态
	 * @param {MODULE_Common_Enum} module 模块定义
	 * @param {Boolean} isForce 是否强制切换
	 * @param {array} args 参数
	 */
	public switchMainState(module: MODULE_Common_Enum, isForce: Boolean = false, ...args: any[]) {
		if (!isForce) {
			if (this._state == module) {
				return;
				// if (this._state == this._defaultState) {
				// 	return;
				// } else {
				// 	module = this._defaultState;
				// }
			}
		}

		this.dispatchEvent(CommonModuleEventType.MainViewBtnClick, this._state, module);

		if (this._state == module && !isForce) {
			return;
		}

		let newMenuState = this._stateDic[module];
		if (newMenuState == null) {
			return;
		}

		if (newMenuState.isLock()) {
			newMenuState.showLockTip();
			return;
		}

		UIMgr.Ins.closeByLayerType(UILayerType.View);
		newMenuState.open(args);

		// let lastState = this._state;
		this._state = module;
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.SwitchMainViewSubView, this._state);

		// if (this._state != lastState) {
		// 	let lastMenuState = this._stateDic[lastState];
		// 	if (lastMenuState != null) {
		// 		lastMenuState.close();
		// 	}
		// }
	}

	public isStateValid(module: MODULE_Common_Enum) {
		let stateMenu = this._stateDic[module];
		if (stateMenu == null) {
			return false;
		}

		return !stateMenu.isLock();
	}

	public get state(): MODULE_Common_Enum {
		return this._state;
	}

	private constructor() {
		super();
	}

	onLoad(): void {
		if (this._stateDic.length <= 0) {
			this._stateDic.add(MODULE_Common_Enum.Hero, new HeroMenuState());
			this._stateDic.add(MODULE_Common_Enum.Equip, new EquipmentMenuState());
			this._stateDic.add(MODULE_Common_Enum.CrystalTower, new CrystalMenuState());
			this._stateDic.add(MODULE_Common_Enum.Risk, new AdvtureMenuState());
			this._stateDic.add(MODULE_Common_Enum.Bag, new BagMenuState());
			this._stateDic.add(MODULE_Common_Enum.Campaign, new CampaignMenuState());

			this._defaultState = MODULE_Common_Enum.Risk;
		}
	}

	onUpdateData(): void {
		return;
	}

	public addHasShowModule(id: number) {
		//基于值的变化而不是当前值+缓存了 不需要记录
		this.waitToShowModule.foreach((key, value) => {
			value.forEach((lo, index) => {
				if (lo.id == id) {
					value.splice(index, 1);
				}
			});
		});
		return;
	}

	public getNextModuleIds(viewName: string): ModuleOpenLO[] {
		if (viewName) {
			let list = this.waitToShowModule.getValue(viewName);
			return list;
		} else {
			let map = {};
			let list: ModuleOpenLO[] = [];
			this.waitToShowModule.foreach((e, value) => {
				value.forEach((config) => {
					if (!map[config.id]) {
						map[config.id] = 1;
						list.push(config);
					}
				});
			});
			return list;
		}
	}

	private onHangUpLayerUpdate() {
		let old = this.recordOldModuleOpen();
		this.updateWaitShowModuleByType([UnlockType_Common_Enum.HangUpSection]);
		this.checkDiff(old);
		this.initMap[MODULE_Common_Enum.HangUp] = true;
	}

	private recordOldModuleOpen() {
		let map = {};
		this.waitToShowModule_old.foreach((key, values) => {
			values.forEach((value) => {
				map[key + value.moduleId] = true;
			});
		});
		return map;
	}

	private checkDiff(map: { [key: string]: boolean }) {
		let allInitDone = true;
		for (let index in this.initMap) {
			let item = this.initMap[index];
			if (!item) allInitDone = false;
		}
		if (!allInitDone) return;

		this.waitToShowModule_old.foreach((key, values) => {
			values.forEach((value) => {
				if (!map[key + value.moduleId]) {
					//新增的
					if (!this.waitToShowModule.getValue(key)) this.waitToShowModule.setValue(key, []);
					this.waitToShowModule.getValue(key).push(value);
				}
			});
		});

		let viewName = this._stateDic.getValue(this._state).viewName;
		if (this.waitToShowModule.getValue(viewName)?.length > 0) {
			if (!UIMgr.Ins.isOpen(ModuleOpenView)) {
				UIMgr.Ins.open(ModuleOpenView, UILayerType.View, { viewName: viewName });
			}
		}
	}

	public updateWaitShowModuleByType(types: UnlockType_Common_Enum[]) {
		let moduleOpenConfigs = ModuleOpenLO.store;
		moduleOpenConfigs.foreach((key, config) => {
			if (!config.isOpen) return;
			let moduleId = config.moduleId;

			let unlockConfig = UnlockLO.get(moduleId);
			if (!unlockConfig) return;

			let condition = JSON.parse(unlockConfig.condition);
			let find = types.indexOf(condition[0]) >= 0;
			if (find) {
				let allow = UnlockMgr.Ins.checkPass(moduleId, false).allow;
				if (allow) {
					let showViews = JSON.parse(config.flyView);
					showViews.forEach((showView: string) => {
						let list = this.waitToShowModule_old.getValue(showView);
						if (!list) {
							list = [];
							this.waitToShowModule_old.setValue(showView, list);
						}
						if (
							list.findIndex((e) => {
								return e.id == config.id;
							}) < 0
						)
							list.push(config);
					});
				}
			}
		});

		this.dispatchEvent(CommonModuleEventType.UnlockTypeUpdate);
	}

	/**
	 * @description: 带今日不再提示的相关代码
	 * @param {ICommonTipsDialogData} params
	 */
	public showCommonTip(params: ICommonTipsDialogData) {
		if (params.cb && params.source) {
			let info = UserCacheMgr.Ins.getTodayData(params.source) as { isSkip: boolean };
			if (info && info.isSkip) {
				params.clickCB({ type: 1 });
				return;
			}
		}
		UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
	}

	/**
 * @description: 带今日不再提示的相关代码
 * @param {ICommonTipsDialogData} params
 */
	public showCommonSellRewardView(params: ICommonSellRewardViewData) {
		if (params.source) {
			let info = UserCacheMgr.Ins.getTodayData(params.source) as { isSkip: boolean };
			if (info && info.isSkip) {
				params.clickCB({ type: 1 });
				return;
			}
		}
		UIMgr.Ins.open(CommonSellRewardView, UILayerType.View, params);
	}

	onEnterGame() {
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.onHangUpLayerUpdate, this);

		this.waitToShowModule_old.clear();
		this.waitToShowModule.clear();
		this.initMap = {
			[MODULE_Common_Enum.HangUp]: false,
		};

		//战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = undefined;
		newBattleConfig.name = i18n("战斗录像");
		newBattleConfig.isModal = true;
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeBattleBack, newBattleConfig);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeBattleBack, this.battleStar, this);

		// 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.CampaignMenu, [NoticeType.ArenaMain, NoticeType.TowerEntrance, NoticeType.trailBoss, NoticeType.DailyFortress]);
		if (QualifyingModule.Ins.isShowEntrance) {
			NoticeMgr.Ins.setChildType(NoticeType.CampaignMenu, [NoticeType.Qualifying]);
		}
		NoticeMgr.Ins.setChildType(NoticeType.CampaignMenu, [NoticeType.Tournament]);

		// NoticeMgr.Ins.setNoticeShowType(NoticeType.CampaignMenu, { showNum: true, onlyCountOne: true })

		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [AnnouncementPanel], MutuallyExclusiveViewOrder.Announcement);
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [ModuleOpenView], MutuallyExclusiveViewOrder.ModuleOpenView);

		this.switchMainState(this._defaultState, true);

		console.log("CommonModule onEnterGame ")
		// 切换后台
		this.loseFocusDt = 0;
		cc.game.on(cc.game.EVENT_HIDE, this._onLoseFocus, this);
		cc.game.on(cc.game.EVENT_SHOW, this._onGetFocus, this);

		//创建广告和下载广告qq
		if ((SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1)) {
			SDKMgr.Ins.sdk.cmd({ type: CmdType.CreatorAndLoadAdvertisement, })
		}
	}

	onExitGame(): void {
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.onHangUpLayerUpdate, this);

		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeBattleBack, this.battleStar, this);
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeBattleBack);

		// 注销红点
		NoticeMgr.Ins.removeCB(NoticeType.CampaignMenu);

		UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [AnnouncementPanel]);
		UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [ModuleOpenView]);

		console.log("CommonModule onExitGame ")
		// 切换后台
		this.loseFocusDt = 0;
		cc.game.off(cc.game.EVENT_HIDE, this._onLoseFocus, this);
		cc.game.off(cc.game.EVENT_SHOW, this._onGetFocus, this);

		SocketMgr.Ins.blockConnect = false;
	}

	/**
	 * @description: 开始游戏入口
	 */
	public startGame() {
		UIMgr.Ins.open(MainView, UILayerType.Menu);
	}

	private battleStar(target: any, args: any[]) {
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeBattleBack);
	}

	public openBattleView() {

		UIMgr.Ins.open(BattleReplayView, UILayerType.View, { battleType: EBattleType_Battle_Enum.EBattleTypeBattleBack });
	}

	public closeBattleView() {
		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeBattleBack);
		if (runtime && runtime.isFocus) {
			UIMgr.Ins.close(BattleReplayView, true);
		}
	}

	private loseFocusDt: number = 0;
	private loseFocusTimer: NodeJS.Timeout
	private _onLoseFocus(): void {
		//要写在最前
		SocketMgr.Ins.blockConnect = true
		this.loseFocusDt = new Date().getTime();
		if (this.loseFocusTimer) clearTimeout(this.loseFocusTimer)
		this.loseFocusTimer = setTimeout(() => {
			GameMgr.Ins.stopPingSche();
			SocketMgr.Ins.close()
			this.loseFocusTimer = null
		}, 60 * 1000);

	}

	private _onGetFocus(): void {
		//要写在最前
		SocketMgr.Ins.blockConnect = false
		if (this.loseFocusTimer) {
			clearTimeout(this.loseFocusTimer)
		}
		// 切后台超过5分钟 服务器会在5分钟断开socket 避免极端情况 少写几秒
		let reSrartDt = 290 * 1000
		let curTime = new Date().getTime()
		if (!SocketMgr.Ins.isConnecting() && (this.loseFocusDt > 0 && curTime - this.loseFocusDt < reSrartDt)) {
			//不超过5分钟 直接重连
			SocketMgr.Ins.connect()
			GameMgr.Ins.startPingSche()
			return
		}
		if (this.loseFocusDt <= 0 || curTime - this.loseFocusDt <= reSrartDt) {
			return;
		}

		AgentMgr.Ins.manualClose();
		let viewVo: NetRecontentViewVo = {
			manualConnect: true,
		};
		UIMgr.Ins.open(NetRecontentView, UILayerType.Post, viewVo);
		this.loseFocusDt = 0;
	}

	addOrderCommend(
		type: OrderCommendType,
		commend: {
			order: number;
			judgeFunc: (...args: any) => boolean;
			judgeFuncThisObj: any;
			commendFunc: (...args: any) => any;
			commendFuncThisObj: any;
		}
	) {
		let data = this._orderCommendDic.getValue(type);
		if (!data) {
			data = {
				block: false,
				dirty: false,
				list: new List(),
			};
			this._orderCommendDic.add(type, data);
		}
		let find = false;
		data.list.forEach((e) => {
			if (e.order == commend.order && e.judgeFunc == commend.judgeFunc && e.judgeFuncThisObj == commend.judgeFuncThisObj && e.commendFunc == commend.commendFunc && e.commendFuncThisObj == commend.commendFuncThisObj) find = true;
		});
		if (!find) {
			data.list.push(commend);
			data.list.sort((a, b) => {
				return a.order - b.order;
			});
		}
	}

	removeOrderCommend(
		type: OrderCommendType,
		commend: {
			order: number;
			judgeFunc: (...args: any) => boolean;
			judgeFuncThisObj: any;
			commendFunc: (...args: any) => any;
			commendFuncThisObj: any;
		}
	) {
		let data = this._orderCommendDic.getValue(type);
		if (!data) {
			return false;
		}
		let findIndex = -1;
		data.list.forEach((e, index) => {
			if (e.order == commend.order && e.judgeFunc == commend.judgeFunc && e.judgeFuncThisObj == commend.judgeFuncThisObj && e.commendFunc == commend.commendFunc && e.commendFuncThisObj == commend.commendFuncThisObj) findIndex = index;
		});
		if (findIndex >= 0) {
			data.list.removeAt(findIndex);
			return true;
		}
		return false;
	}

	/**
	 * @description: 从order开始（从小到大）判断是否需要调用函数。如果需要，调用并停止流程，否则继续判断下一个order
	 *   PS:  最后一环也需要调用此函数来取消dirty状态
	 * @param {OrderCommendType} type 事件类型
	 * @param {number} order 优先级
	 * @param  params 参数 包括判断函数参数 commend函数参数 是否阻止冒泡参数
	 */
	callOrderCommend(
		type: OrderCommendType,
		order: number,
		params: {
			blockBubble?: boolean;
			judgeFuncParams?: any;
			commendFuncParams?: any;
		} = undefined,
		isOrderDone = false
	) {
		let data = this._orderCommendDic.getValue(type);
		if (!data || data.block) {
			return false;
		}
		if (isOrderDone) data.dirty = false;
		if (data.dirty) return;

		let len = data.list.length;
		let findResult = undefined;
		for (let i = 0; i < len; i++) {
			let item = data.list.get(i);
			if (params && params.blockBubble) {
				if (item.order == order) {
					if (item.judgeFunc.call(item.judgeFuncThisObj, params && params.judgeFuncParams)) {
						findResult = item;
					}
					break;
				} else if (item.order > order) {
					break;
				}
			} else {
				if (item.order >= order) {
					if (item.judgeFunc.call(item.judgeFuncThisObj, params && params.judgeFuncParams)) {
						findResult = item;
						break;
					}
				}
			}
		}
		if (findResult) {
			findResult.commendFunc.call(findResult.commendFuncThisObj, params && params.commendFuncParams);
			data.dirty = true;
		}
	}

	blockOrderCommend(type: OrderCommendType, block: boolean) {
		let data = this._orderCommendDic.getValue(type);
		if (!data) {
			return false;
		}
		data.block = block;
	}

	public setDebugDisplayStats(value: boolean) {
		cc.debug.setDisplayStats(value);
	}

	/**
	 * 更新模块数据
	 */
	public updateModuleData(s2c: GetLoginGameCommonInfoR_LoginGame_S2C) {
		//背包
		if (s2c.playerItem.items) {
			BagModule.Ins.updateItemInfo(s2c.playerItem.items);
		}
		NoticeMgr.Ins.orderDone(NoticeOrder.BagData);
		BagModule.Ins.initDataComplete = true;

		//挂机
		HangUpModule.Ins.updateInfo(s2c.hangUpSystemInfo.hangUpInfo);
		HangUpModule.Ins.updateChallengeInfo(s2c.hangUpSystemInfo.challengeInfo);
		HangUpModule.Ins.dealOfflineReward(s2c.offlineHangUp);
		HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.Inited);

		//英雄
		HeroModule.Ins.onGetHeroInfoRequestR(s2c.heroInfo);

		HeroModule.Ins.onGetHeroCommonInfoR(s2c.heroCommonInfo);

		HeroEquipModule.Ins.addEquipList(s2c.equipInfo.equipList);

		//扭蛋
		s2c.userGashaponInfos.infos.forEach((e) => {
			GashaponModule.Ins.updateInfo(e);
		});

		//
		SummonerModule.Ins.updateSummonerInfo(s2c.summonerInfo.info);

		// 好友相关数据
		// FriendModule.Ins.updateFriendList(s2c?.friendList?.friendList, true);
		// FriendModule.Ins.updateRequestList(s2c?.requestList?.requestList, true);
		// FriendModule.Ins.updateRecommendList(s2c?.recommendList);
		// FriendModule.Ins.updateGoodList(s2c?.friendGoodsInfo?.goodsList);
		//这个需要在更新好友数据之后更新
		// FriendModule.Ins.updateCanInfo(s2c?.friendPetCanInfo);

		// 任务相关数据
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow || !s2c?.taskInfo?.err) {
			// s2c.taskInfo?.tasks.foreach((type: number, taskInfo: GetTaskInfoR_Task_S2C) => {
			// 	TaskModule.Ins.update(taskInfo.tasks, type);
			// });
			TaskModule.Ins.initTaskData(s2c.taskInfo?.tasks);
			TaskModule.Ins.secAchInfo.update(s2c.taskInfo?.secondAchievementTask);
			TaskModule.Ins.dailyTaskInfo = s2c.taskInfo?.dailyTask;
			TaskModule.Ins.weekTask = s2c.taskInfo?.weekTask;
		}
	}



	public async getAnnouncementAndOpen(type: AnnouncementPanelType, checkCache = false, showMsgWhenEmpty = false) {
		if (!this._isAnnounceExpired(type)) {
			if (type == AnnouncementPanelType.Channel) {
				if (checkCache) {
					this._checkCacheAndOpenChannelAnnounce()
				} else {
					UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
						type: AnnouncementPanelType.Channel,
					})
				}
			} else {
				if (checkCache) {
					this._checkCacheAndOpenGameAnnounce()
				} else {
					UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
						type: AnnouncementPanelType.Game,
					})
				}
			}
		} else {
			//过期了
			if (type == AnnouncementPanelType.Channel) {
				this._getAnnouncement(type).then((data: any) => {
					this.channelAnnouncement = {
						editTime: data.editTime || 0,
						titles: data.title || [],
						imgs: data.img || [],
						contents: data.content || [],
						cacheTime: (new Date().getTime())
					}
					if (checkCache) {
						this._checkCacheAndOpenChannelAnnounce()
					} else {
						UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
							type: AnnouncementPanelType.Channel,
						})
					}
				}, () => {
					this.channelAnnouncement = undefined
					if (showMsgWhenEmpty) {
						PopMgr.Ins.show(`暂无公告`)
					}
				})
			} else {
				this._getAnnouncement(type).then((data: any) => {
					this.gameAnnouncement = {
						editTime: data.editTime || 0,
						titles: data.title || [],
						imgs: data.img || [],
						contents: data.content || [],
						cacheTime: (new Date().getTime())
					}
					if (checkCache) {
						this._checkCacheAndOpenGameAnnounce()
					} else {
						UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
							type: AnnouncementPanelType.Game,
						})
					}
				}, () => {
					this.gameAnnouncement = undefined
					if (showMsgWhenEmpty) {
						PopMgr.Ins.show(`暂无公告`)
					}
				})
			}
		}
	}

	private _getAnnouncement(type: AnnouncementPanelType) {
		let argsDic = new Dictionary<string, string>();
		if (type == AnnouncementPanelType.Channel) {
			argsDic.add("action", "get_yyNoticeApi");
		} else {
			argsDic.add("action", "get_gameVerNoticeApi");
			argsDic.add("code", AgentConfig.Ins.jsVer);
		}
		return new Promise((resolve, reject) => {
			GameHttp.get(HostType.Center, argsDic, (error: any, jsStr: string) => {
				let data = JSON.parse(jsStr)
				if (!error && data && data.code == 200) {
					if (data.data && data.data.title && data.data.title.length > 0) {
						resolve(data.data)
					} else {
						reject()
					}
				} else {
					reject()
				}
			});
		})
	}


	private _checkCacheAndOpenChannelAnnounce() {
		let allowOpen = this.channelAnnouncement.titles.length > 0 && SDKMgr.Ins.getPerformConfig(PerformType.CloseAnnouncement, 1) == 1

		let stopAutoAnnouncement = UserCacheMgr.Ins.getBaseTypeData(`StopAutoAnnouncement${AnnouncementPanelType.Channel}`)
		let cache = UserCacheMgr.Ins.getBaseTypeData("ChannelAnnouncement") as number || 0
		if (stopAutoAnnouncement) {
			//不想看  但是更新了
			if (this.channelAnnouncement.editTime != cache) {
				UserCacheMgr.Ins.saveBaseTypeData(`StopAutoAnnouncement${AnnouncementPanelType.Channel}`, 0)
				if (allowOpen)
					UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
						type: AnnouncementPanelType.Channel,
					})
			}
		} else {
			//就是想看
			if (allowOpen && this.gameAnnouncement.editTime != cache)
				UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
					type: AnnouncementPanelType.Channel,
				})
		}
		UserCacheMgr.Ins.saveBaseTypeData("ChannelAnnouncement", this.channelAnnouncement.editTime)

	}
	private _checkCacheAndOpenGameAnnounce() {
		let allowOpen = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Notice, false).allow
			&& SDKMgr.Ins.getPerformConfig(PerformType.CloseAnnouncement, 1) == 1
			&& this.gameAnnouncement.titles.length > 0

		let stopAutoAnnouncement = UserCacheMgr.Ins.getBaseTypeData(`StopAutoAnnouncement${AnnouncementPanelType.Game}`)
		let cache = UserCacheMgr.Ins.getBaseTypeData("GameAnnouncement") as number || 0
		if (stopAutoAnnouncement) {
			//不想看  但是更新了
			if (this.gameAnnouncement.editTime != cache) {
				UserCacheMgr.Ins.saveBaseTypeData(`StopAutoAnnouncement${AnnouncementPanelType.Game}`, 0)
				if (allowOpen)
					UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
						type: AnnouncementPanelType.Game,
					})
			}
		} else {
			//就是想看
			if (allowOpen && this.gameAnnouncement.editTime != cache)
				UIMgr.Ins.open(AnnouncementPanel, UILayerType.View, {
					type: AnnouncementPanelType.Game,
				})
		}
		UserCacheMgr.Ins.saveBaseTypeData("GameAnnouncement", this.gameAnnouncement.editTime)
	}

	private _isAnnounceExpired(type: AnnouncementPanelType) {
		let announcement: AnnouncementDataType = undefined
		if (type == AnnouncementPanelType.Channel) {
			announcement = this.channelAnnouncement
		} else {
			announcement = this.gameAnnouncement
		}
		if (!announcement) return true

		let curTime = new Date().getTime()
		let cacheTime = announcement.cacheTime || 0
		//缓存5分钟
		if (curTime - cacheTime < 10 * 60 * 1000) {
			return false
		}
		return true
	}

}
