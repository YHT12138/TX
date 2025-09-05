import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { RouteBattleRecord_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildWarBattleStartView } from "../GuildWarBattleStartView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { GuildTowerType, GuildWarBattleStatus, GuildWarEntityWithdrawType, GuildWarOverCache, GuildWarTowerPos, RouteMap2Name } from "../types/GuildWarType";
import { SoldierEntityVo } from "../vos/SoldierEntityVo";
import { TowerEntityVo } from "../vos/TowerEntityVo";
import { SoldierEntity } from "./base/SoldierEntity";
import { TowerEntity } from "./base/TowerEntity";

// const ResMap = {
// 	gj_img_hongshuijing: { name: "gj_img_hongshuijing", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing" }, // 红魂火
// 	gj_img_hongshuijing2: { name: "gj_img_hongshuijing2", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing2" }, // 废红魂火
// 	gj_img_hongshuijing3: { name: "gj_img_hongshuijing3", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing3" }, // 废红塔
// 	gj_img_hongta: { name: "gj_img_hongta", path: "guild_war/ui/ui_atlas/gj_img_hongta" }, // 红塔
// 	gj_img_lanshuijing: { name: "gj_img_lanshuijing", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing" }, // 蓝魂火
// 	gj_img_lanshuijing2: { name: "gj_img_lanshuijing2", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing2" }, // 废蓝魂火
// 	gj_img_lanshuijing3: { name: "gj_img_lanshuijing3", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing3" }, // 废蓝塔
// 	gj_img_lanta: { name: "gj_img_lanta", path: "guild_war/ui/ui_atlas/gj_img_lanta" }, // 蓝塔
// 	gj_img_hongdian1: { name: "gj_img_hongdian1", path: "guild_war/ui/ui_atlas/gj_img_hongdian1" }, // 分数红亮点
// 	gj_img_hongdian2: { name: "gj_img_hongdian2", path: "guild_war/ui/ui_atlas/gj_img_hongdian2" }, // 分数红底
// 	gj_img_landian1: { name: "gj_img_landian1", path: "guild_war/ui/ui_atlas/gj_img_landian1" }, // 分数蓝亮点
// 	gj_img_landian2: { name: "gj_img_landian2", path: "guild_war/ui/ui_atlas/gj_img_landian2" }, // 分数蓝底

// 	ui_fangyutaguangyun_lang: { name: "ui_fangyutaguangyun_lang", path: "guild_war/spine/eff/ui_fangyutaguangyun_lang" },
// 	ui_fangyutaguangyun_hong: { name: "ui_fangyutaguangyun_hong", path: "guild_war/spine/eff/ui_fangyutaguangyun_hong" },
// 	ui_feixuranshao_1: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
// 	ui_shuijingguangyun_hong: { name: "ui_shuijingguangyun_hong", path: "guild_war/spine/eff/ui_shuijingguangyun_hong" },
// 	ui_shuijingguangyun_lang: { name: "ui_shuijingguangyun_lang", path: "guild_war/spine/eff/ui_shuijingguangyun_lang" },
// 	ui_fangyutabaoza_hong: { name: "ui_fangyutabaoza_hong", path: "guild_war/spine/eff/ui_fangyutabaoza_hong" },
// 	ui_fangyutabaoza_lang: { name: "ui_fangyutabaoza_lang", path: "guild_war/spine/eff/ui_fangyutabaoza_lang" },
// 	ui_shuijingbaoza_hong: { name: "ui_shuijingbaoza_hong", path: "guild_war/spine/eff/ui_shuijingbaoza_hong" },
// 	ui_shuijingbaoza_lang: { name: "ui_shuijingbaoza_lang", path: "guild_war/spine/eff/ui_shuijingbaoza_lang" },
// };

const ModelResMap = {
	Top: ["model/XB_01/XB_01", "model/XB_01/XB_01"],
	Mid: ["model/XB_01/XB_01", "model/XB_01/XB_01"],
	Bot: ["model/XB_03/XB_03", "model/XB_03/XB_03"],
};

export class GuildWarBattleMgr {
	private readonly RouteNum = 3;
	// private readonly EntityPos = {
	// 	// 0左开始点、1左塔点、2左停顿点、3右停顿点、4右塔点、5右开始点
	// 	Top: [cc.v2(-272, -120), cc.v2(-293, 33), cc.v2(-280, 240), cc.v2(-170, 255), cc.v2(-28, 249), cc.v2(109, 246)],
	// 	Mid: [cc.v2(-206, -169), cc.v2(-120, -118), cc.v2(-50, -35), cc.v2(35, 15), cc.v2(87, 73), cc.v2(161, 158)],
	// 	Bot: [cc.v2(-161, -263), cc.v2(110, -298), cc.v2(230, -275), cc.v2(290, -255), cc.v2(298, -59), cc.v2(289, 113)],
	// };
	private readonly CrystalPos = [cc.v2(-278, -251), cc.v2(274, 217)];

	private model_layer: cc.Node = undefined;
	private tower_layer: cc.Node = undefined;

	//
	private _module: GuildWarModule = GuildWarModule.Ins;
	// 小兵模型缓存
	private _soldierStore: Dictionary<number, List<SoldierEntity>> = new Dictionary<number, List<SoldierEntity>>();
	// 防御塔缓存
	private _towerStore: Dictionary<number, List<TowerEntity>> = new Dictionary<number, List<TowerEntity>>();
	// 当前阶段信息
	private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;

	public init(root: cc.Node) {
		this.model_layer = root.getChildByName("model_layer");
		this.tower_layer = root.getChildByName("tower_layer");

		this._curPhaseInfo = this._module.getCurPhaseInfo();

		// 计算当前魂塔状态（注：不是普通防御塔）
		let curShuijingStatus = GuildWarBattleStatus.Waiting;
		let isWin = false;
		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
			let gameOver = true; // 三路是否打完
			for (let routeIndex = 1; routeIndex <= this.RouteNum; routeIndex++) {
				let routeStatus: GuildWarBattleStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(routeIndex);
				if (routeStatus <= GuildWarBattleStatus.Fighting) {
					gameOver = false;
					break;
				}
			}

			if (gameOver) {
				curShuijingStatus = GuildWarBattleStatus.Over;

				// 计算输赢
				let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = this._module.getMyGuildBattleInfo();
				switch (myGuildBattleInfo?.result) {
					case EBattleResult_Battle_Enum.EBattleResultWin: {
						isWin = true;
						break;
					}
					case EBattleResult_Battle_Enum.EBattleResultLose: {
						isWin = false;
						break;
					}
					case EBattleResult_Battle_Enum.EBattleResultDraw: {
						isWin = true;
						break;
					}
					default: {
						isWin = false;
						break;
					}

				}

			} else {
				curShuijingStatus = GuildWarBattleStatus.Fighting;
			}
		} else {
			curShuijingStatus = GuildWarBattleStatus.Waiting;
		}

		//// 创建魂火 ////
		let crystalLVo = new TowerEntityVo();
		crystalLVo.name = `crystal_l`;
		crystalLVo.x = this.CrystalPos[0].x;
		crystalLVo.y = this.CrystalPos[0].y;
		crystalLVo.effOffsetY = 60;
		crystalLVo.towerType = GuildTowerType.Highland;
		crystalLVo.status = curShuijingStatus;
		crystalLVo.isWin = isWin;
		crystalLVo.team = 0;

		let crystalRVo = new TowerEntityVo();
		crystalRVo.name = `crystal_r`;
		crystalRVo.x = this.CrystalPos[1].x;
		crystalRVo.y = this.CrystalPos[1].y;
		crystalRVo.effOffsetY = 60;
		crystalRVo.towerType = GuildTowerType.Highland;
		crystalRVo.status = curShuijingStatus;
		crystalRVo.isWin = !isWin;
		crystalRVo.team = 1;

		let crystalL = new TowerEntity();
		crystalL.init(this.tower_layer, crystalLVo, this);

		let crystalR = new TowerEntity();
		crystalR.init(this.tower_layer, crystalRVo, this);

		this._towerStore.add(0, new List<TowerEntity>().add(crystalL).add(crystalR));

		for (let routeIndex = 1; routeIndex <= this.RouteNum; routeIndex++) {
			let routeInfo: RouteBattleRecord_GuildWar_S2C = GuildWarModule.Ins.getRouteBattleRecordByRouteIndex(routeIndex);

			let routeName = RouteMap2Name[routeIndex];
			let posArr = GuildWarTowerPos[routeIndex];
			let modelArr = ModelResMap[routeName];

			let curRouteStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(routeIndex);
			curRouteStatus = curRouteStatus == GuildWarBattleStatus.FightEnd ? GuildWarBattleStatus.Over : curRouteStatus;

			//// 创建防御塔 ////
			let towerLVo = new TowerEntityVo();
			towerLVo.name = `tower_${routeName}_l`;
			towerLVo.x = posArr[0].x;
			towerLVo.y = posArr[0].y;
			towerLVo.effOffsetY = 60;
			towerLVo.towerType = GuildTowerType.Normal;
			towerLVo.status = curRouteStatus;
			towerLVo.team = 0;
			if (!routeInfo || routeInfo.result != EBattleResult_Battle_Enum.EBattleResultLose) {
				towerLVo.isWin = true;
			} else {
				towerLVo.isWin = false;
			}

			let towerRVo = new TowerEntityVo();
			towerRVo.name = `tower_${routeName}_r`;
			towerRVo.x = posArr[1].x;
			towerRVo.y = posArr[1].y;
			towerRVo.effOffsetY = 60;
			towerRVo.towerType = GuildTowerType.Normal;
			towerRVo.status = curRouteStatus;
			towerRVo.team = 1;
			if (!routeInfo || routeInfo.result != EBattleResult_Battle_Enum.EBattleResultWin) {
				towerRVo.isWin = true;
			} else {
				towerRVo.isWin = false;
			}

			let towerL = new TowerEntity();
			towerL.init(this.tower_layer, towerLVo, this);

			let towerR = new TowerEntity();
			towerR.init(this.tower_layer, towerRVo, this);

			this._towerStore.add(routeIndex, new List<TowerEntity>().add(towerL).add(towerR));

			//// 创建小兵 ////
			let soldierLVo = new SoldierEntityVo();
			soldierLVo.name = `model_${routeName}_l`;
			soldierLVo.modelRes = modelArr[0];
			soldierLVo.isFlipX = false;
			soldierLVo.route = routeIndex;
			soldierLVo.team = 0;
			soldierLVo.status = curRouteStatus;
			if (!routeInfo || routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
				soldierLVo.isWin = true;
			} else {
				soldierLVo.isWin = false;
			}

			let soldierL = new SoldierEntity();
			soldierL.init(this.model_layer, soldierLVo, this);

			let soldierRVo = new SoldierEntityVo();
			soldierRVo.name = `model_${routeName}_r`;
			soldierRVo.modelRes = modelArr[1];
			soldierRVo.isFlipX = true;
			soldierRVo.route = routeIndex;
			soldierRVo.team = 1;
			soldierRVo.status = curRouteStatus;
			if (!routeInfo || routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
				soldierRVo.isWin = true;
			} else {
				soldierRVo.isWin = false;
			}

			let soldierR = new SoldierEntity();
			soldierR.init(this.model_layer, soldierRVo, this);

			this._soldierStore.add(routeIndex, new List<SoldierEntity>().add(soldierL).add(soldierR));

		}
	}

	public addEvents() {
		GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
	}

	public removeEvents() {
		GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
	}

	private _onGuildWarStatusUpdateHandler(target: GuildWarModule, args: [GuildWarStatus_Guild_Enum, GuildWarStatus_Guild_Enum]) {
		let lastStatus = args[0];
		let curStatus = args[1];

		this._curPhaseInfo = this._module.getCurPhaseInfo();


		if (curStatus == GuildWarStatus_Guild_Enum.Battle) {
			// 士兵
			this._soldierStore.foreach((routeIndex: number, entityList: List<SoldierEntity>, index: number) => {
				let entity0 = entityList.get(0);
				let entity1 = entityList.get(1);
				entity0.setState(GuildWarBattleStatus.Start);
				entity1.setState(GuildWarBattleStatus.Start);
			})

			// 防御塔/魂火
			this._towerStore.foreach((routeIndex: number, towerList: List<TowerEntity>, index: number) => {
				let tower0 = towerList.get(0);
				let tower1 = towerList.get(1);
				tower0.setState(GuildWarBattleStatus.Start);
				tower1.setState(GuildWarBattleStatus.Start);
			})

			// 弹出战斗开始提示框
			UIMgr.Ins.open(GuildWarBattleStartView, UILayerType.View);
		} else {
			// 士兵
			this._soldierStore.foreach((routeIndex: number, entityList: List<SoldierEntity>, index: number) => {
				let entity0 = entityList.get(0);
				let entity1 = entityList.get(1);
				entity0.setState(GuildWarBattleStatus.Waiting);
				entity1.setState(GuildWarBattleStatus.Waiting);
			})

			// 防御塔/魂火
			this._towerStore.foreach((routeIndex: number, towerList: List<TowerEntity>, index: number) => {
				let tower0 = towerList.get(0);
				let tower1 = towerList.get(1);
				tower0.setState(GuildWarBattleStatus.Waiting);
				tower1.setState(GuildWarBattleStatus.Waiting);
			})
		}
	}

	/**
	 * 战场主循环
	 */
	public mainLoop() {
		let curPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(TimerManager.Ins.getServerTime());

		/////// 战斗期间战场表现 ///////
		if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {

			let gameOver = true; // 三路是否打完

			this._soldierStore.foreach((routeIndex: number, entityList: List<SoldierEntity>, index: number) => {

				let routeStatus = GuildWarModule.Ins.getRouteStatueByRouteIndex(routeIndex);
				let entity0 = entityList.get(0);
				let entity1 = entityList.get(1);

				if (
					entity0.vo.status == GuildWarBattleStatus.Fighting &&
					entity1.vo.status == GuildWarBattleStatus.Fighting &&
					routeStatus == GuildWarBattleStatus.FightEnd
				) { // 战斗打完
					let routeInfo: RouteBattleRecord_GuildWar_S2C = GuildWarModule.Ins.getRouteBattleRecordByRouteIndex(routeIndex);
					let withdraw0: GuildWarEntityWithdrawType, withdraw1: GuildWarEntityWithdrawType = GuildWarEntityWithdrawType.FlyAway;
					let soliderResL: boolean, soliderResR: boolean = true;
					let towerResL: boolean, towerResR: boolean = true;
					switch (routeInfo?.result) {
						case EBattleResult_Battle_Enum.EBattleResultWin: {
							withdraw0 = GuildWarEntityWithdrawType.Advance;
							withdraw1 = GuildWarEntityWithdrawType.FlyAway;
							soliderResL = towerResL = true;
							soliderResR = towerResR = false;
							break;
						}
						case EBattleResult_Battle_Enum.EBattleResultLose: {
							withdraw0 = GuildWarEntityWithdrawType.FlyAway;
							withdraw1 = GuildWarEntityWithdrawType.Advance;
							soliderResL = towerResL = false;
							soliderResR = towerResR = true;
							break;
						}
						case EBattleResult_Battle_Enum.EBattleResultDraw: {
							withdraw0 = GuildWarEntityWithdrawType.FlyAway;
							withdraw1 = GuildWarEntityWithdrawType.FlyAway;
							// 平局结果 (士兵:false;防御塔:true;)
							soliderResL = soliderResR = false;
							towerResL = towerResR = true;
							break;
						}
					}

					// 切换士兵状态
					entity0.vo.withdraw = withdraw0;
					entity0.vo.isWin = soliderResL;
					entity0.setState(GuildWarBattleStatus.FightEnd);

					entity1.vo.withdraw = withdraw1;
					entity1.vo.isWin = soliderResR;
					entity1.setState(GuildWarBattleStatus.FightEnd);


					// 切换防御塔状态
					let tower0: TowerEntity = this._towerStore.getValue(routeIndex).get(0);
					tower0.vo.isWin = towerResL;
					tower0.setState(GuildWarBattleStatus.FightEnd);

					let tower1: TowerEntity = this._towerStore.getValue(routeIndex).get(1);
					tower1.vo.isWin = towerResR;
					tower1.setState(GuildWarBattleStatus.FightEnd);
				}

				if (routeStatus <= GuildWarBattleStatus.Fighting) {
					gameOver = false;
				}
			})

			let GuildWarOverCacheInfo: { startDt: number } = UserCacheMgr.Ins.getData(GuildWarOverCache);
			if (gameOver && this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle && (!GuildWarOverCacheInfo || (GuildWarOverCacheInfo.startDt != this._curPhaseInfo.startDt))) {
				let myGuildBattleInfo = GuildWarModule.Ins.getMyGuildBattleInfo();
				let crystalL: TowerEntity = this._towerStore.getValue(0).get(0);
				crystalL.vo.isWin = myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultWin;
				crystalL.setState(GuildWarBattleStatus.FightEnd);

				let crystalR: TowerEntity = this._towerStore.getValue(0).get(1);
				crystalR.vo.isWin = myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultLose;
				crystalR.setState(GuildWarBattleStatus.FightEnd);

				UserCacheMgr.Ins.saveData(GuildWarOverCache, { startDt: this._curPhaseInfo.startDt });
				GuildWarModule.Ins.dispatchEvent(GuildWarEventType.GuildWarOver);
			}
		}
	}

	/**
	 * 创建节点
	 * @param name
	 * @returns
	 */
	public createNode(name: string = null, anchorX: number = 0.5, anchorY: number = 0.5): cc.Node {
		let node = new cc.Node(name);
		node.anchorX = anchorX;
		node.anchorY = anchorY;
		return node;
	}

	public dispose() {
		while (this._soldierStore.length > 0) {
			let soldiers = this._soldierStore.removeAt(this._soldierStore.length - 1);
			while (soldiers.length > 0) {
				soldiers.pop().dispose();
			}
		}

		while (this._towerStore.length > 0) {
			let towers = this._towerStore.removeAt(this._towerStore.length - 1);
			while (towers.length > 0) {
				towers.pop().dispose();
			}
		}
	}

}
