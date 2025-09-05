import { FishingBoxUpgradeLO } from "../../config/FishingBoxUpgradeLO";
import { FishLO } from "../../config/FishLO";
import { FishTypeLO } from "../../config/FishTypeLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EFishType_Fishing_Enum } from "../../proxy/proto/FishingProto";
import { FishInfos_FishTank_S2C, FishInfo_FishTank_S2C, FishTankClientInfo_FishTank_S2C } from "../../proxy/proto/FishTankProto";
import { Fish_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { FishTankProxy } from "../../proxy/proxy/FishTankProxy";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { FishingModule } from "../fishing/FishingModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { FishTankEventType } from "./types/FishTankEventType";

@RefClass
@MVCRegister
export class FishTankModule extends BaseModule<FishTankEventType> {
	private static _instance: FishTankModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!FishTankModule._instance) {
			FishTankModule._instance = new FishTankModule();
		}
		return FishTankModule._instance;
	}

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.FishTank, this.jumpToFishTankView);
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onChallagenInfoUpdateHandler, this);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, false).allow) {
			this._isInit = true;
			FishTankProxy.Ins.GetFishTankClientInfoRequest();
		}

		FishingBoxUpgradeLO.store.foreach((level: number, upgradeCfg: FishingBoxUpgradeLO, index: number) => {
			(<any[]>upgradeCfg.fishCfg).forEach((info: number[]) => {
				let type = info[0];
				let num = info[1];

				if (this.tankLevelFishTypeNumMap.contains(type)) {
					this.tankLevelFishTypeNumMap.getValue(type).add(level, num);
				} else {
					let typeDic = new Dictionary<number, number>();
					typeDic.add(level, num);
					this.tankLevelFishTypeNumMap.add(type, typeDic);
				}
			});
		});

		FishTypeLO.store.foreach((type: number, fishTypeCfg: FishTypeLO, index: number) => {
			this.fishTypeHighLimitMap.add(type, 0);
		});

		FishLO.store.foreach((code: number, fishCfg: FishLO, index: number) => {
			let num = this.fishTypeHighLimitMap.getValue(fishCfg.type);
			this.fishTypeHighLimitMap.overlay(fishCfg.type, ++num);
		});

		NoticeMgr.Ins.registerCB(NoticeType.FishTankEntrance, this._checkFishTankRp, this);
	}

	onExitGame() {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.FishTank, this.jumpToFishTankView);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onChallagenInfoUpdateHandler, this);

		NoticeMgr.Ins.removeCB(NoticeType.FishTankEntrance);

		// 清除数据
		this._isInit = false;
		this._fishTankClientInfo.clear();
		this.tankLevelFishTypeNumMap.clear();
	}

	onLoad() { }

	onUpdateData(): void {
		this._onOnNewDayPushHandler();
	}

	/**
	 * 跨天
	 */
	private _onOnNewDayPushHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, false).allow) {
			FishTankProxy.Ins.GetFishTankClientInfoRequest();
		}
	}

	private jumpToFishTankView() {
	}

	private _onChallagenInfoUpdateHandler() {
		if (!this._isInit && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, false).allow) {
			this._isInit = true;
			FishTankProxy.Ins.GetFishTankClientInfoRequest();
		}
	}

	// 是否初始化
	private _isInit: boolean = false;
	// 鱼类型-置物坊等级-可放数量 映射
	public tankLevelFishTypeNumMap: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>();
	// 置物坊数据
	private _fishTankClientInfo: Dictionary<string, FishTankClientInfo_FishTank_S2C> = new Dictionary<string, FishTankClientInfo_FishTank_S2C>;
	// 鱼类型-鱼上限
	public fishTypeHighLimitMap: Dictionary<number, number> = new Dictionary<number, number>();

	/**
	 * 通过uuid获取置物坊信息
	 * @param uuid 
	 */
	public getFishTankClientInfoByUuid(uuid: string): FishTankClientInfo_FishTank_S2C {
		let res: FishTankClientInfo_FishTank_S2C = null;
		if (this._fishTankClientInfo.contains(uuid)) {
			res = this._fishTankClientInfo.getValue(uuid);
		} else {
			res = new FishTankClientInfo_FishTank_S2C();
			res.fishInfos = null;
			res.heroUuid = uuid;
			res.level = 1;
		}
		return res;
	}

	/**
	 * 获取全部置物坊数据
	 * @returns 
	 */
	public getAllFishTankClientInfo(): Dictionary<string, FishTankClientInfo_FishTank_S2C> {
		return this._fishTankClientInfo;
	}

	/**
	 * 通过鱼type获取鱼数据
	 * @param fishType 
	 * @returns 
	 */
	public getFishByType(fishType: EFishType_Fishing_Enum): List<Fish_GameDef_S2C> {
		let fishList: List<Fish_GameDef_S2C> = new List<Fish_GameDef_S2C>();
		FishingModule.Ins.fishList.forEach((fish: Fish_GameDef_S2C) => {
			let fishCfg = FishLO.get(fish.code);
			if (fishCfg?.type == fishType) {
				fishList.add(fish);
			}
		});
		return fishList;
	}

	public getRandomFish(fishNode: cc.Node, fishTank: cc.Node, tweentList: List<cc.Tween>, addYRange: number[], tween?: cc.Tween) {
		// 控制左右游动的范围幅度必须大于鱼的长度
		let tweenCache = null;
		//屏蔽游泳动画
		// let randomX = RandomUtils.getRandomInt(0, fishTank.width);
		// let whileTime = 100;
		// while (Math.abs(randomX - fishNode.x) < fishNode.width && whileTime > 0) {
		// 	randomX = RandomUtils.getRandomInt(0, fishTank.width);
		// 	whileTime--;
		// }
		// if (whileTime < 0) {
		// 	this.log("计算出错");
		// }
		// // 控制上下游动的范围幅度
		// let randomAddY = RandomUtils.getRandomInt(addYRange[0], addYRange[1]);
		// let randomY = fishNode.y + randomAddY;
		// randomY = Math.min(randomY, fishTank.height);
		// randomY = Math.max(randomY, 0);

		// var pos = cc.v2(randomX - fishNode.x, randomY - fishNode.y);
		// var dis = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
		// let time = dis / 40
		// let originScaleX = fishNode.scaleX;
		// let cuScaleX = randomX > fishNode.x ? Math.abs(originScaleX) : -Math.abs(originScaleX);
		// let setX = fishNode.x;
		// if (originScaleX != cuScaleX) {
		// 	// 换方向游动了，因为spine的锚点原因，需要重新计算起始坐标
		// 	setX = fishNode.x + fishNode.width * cuScaleX
		// }
		tween?.stop()

		tweenCache = cc.tween(fishNode)
		.set({ scale: 0.3, x: addYRange[0], y: addYRange[1] })
		.to(100, { x: addYRange[0], y: addYRange[1] })
		.call(this.getRandomFish.bind(this, fishNode, fishTank, tweentList, addYRange, tweenCache))
		.start()

		tweentList.push(tweenCache);
	}

	/**
	 * 更新置物坊信息
	 * @param info 
	 */
	public updateFishTankClientInfo(info: FishTankClientInfo_FishTank_S2C) {
		if (this._fishTankClientInfo.contains(info.heroUuid)) {
			this._fishTankClientInfo.overlay(info.heroUuid, info);
		} else {
			this._fishTankClientInfo.add(info.heroUuid, info);
		}

		this.dispatchEvent(FishTankEventType.FishTankClientInfoUpdate, info);
		NoticeMgr.Ins.updateNotice(NoticeType.FishTankEntrance);
	}


	/**
	 * 通过位置和鱼信息获取鱼uuid
	 * @param pos 
	 * @param fishInfo 
	 * @returns 
	 */
	public getFishByPos(pos: number, fishInfo: List<FishInfo_FishTank_S2C>): null | FishInfo_FishTank_S2C {
		if (!fishInfo) {
			return null;
		}

		for (let i = 0, len = fishInfo.length; i < len; i++) {
			let info = fishInfo.get(i);
			if (info.pos == pos) {
				return info;
			}
		}

		return null;
	}

	/**
	 * 检查指定鱼是否已穿戴
	 * @param uuid 
	 */
	public isInFishTank(uuid: string) {
		let clientInfoList = this._fishTankClientInfo.getValues();
		for (let i = 0, lenI = clientInfoList.length || 0; i < lenI; i++) {
			let clientInfo: FishTankClientInfo_FishTank_S2C = clientInfoList.get(i);
			for (let j = 0, lenJ = clientInfo.fishInfos?.length || 0; j < lenJ; j++) {
				let info1: FishInfos_FishTank_S2C = clientInfo.fishInfos.getValueByIndex(j);
				for (let k = 0, lenK = info1.fishInfo?.length || 0; k < lenK; k++) {
					let info2: FishInfo_FishTank_S2C = info1.fishInfo.get(k);
					if (info2.uuid == uuid) {
						return true;
					}
				}
			}
		}

		return false;
	}

	
	/**
	 * 通过鱼uuid获取穿戴的英雄uuid
	 * @param fishUuid 
	 * @returns 
	 */
	public findHeroUuidByFishUuid(fishUuid: string): string | null {
		let formationHeros = HeroModule.Ins.heroList;
		for (let j = 0, lenJ = formationHeros.length; j < lenJ; j++) {
			let heroUuid = formationHeros.get(j).uuid;
			let clientInfo: FishTankClientInfo_FishTank_S2C = this.getFishTankClientInfoByUuid(heroUuid);
			for (let j = 0, lenJ = clientInfo.fishInfos?.length || 0; j < lenJ; j++) {
				let info1: FishInfos_FishTank_S2C = clientInfo.fishInfos.getValueByIndex(j);
				for (let k = 0, lenK = info1.fishInfo?.length || 0; k < lenK; k++) {
					let info2: FishInfo_FishTank_S2C = info1.fishInfo.get(k);
					if (info2.uuid == fishUuid) {
						return heroUuid;
					}
				}
			}
		}
		return null;
	}

	/**
	 * 获取指定置物坊uuid升级消耗信息
	 * @param uuid 
	 * @returns 
	 */
	public getUpgradeCostInfoByUuid(uuid: string): { cost: IEntityDataLoader, isDoBreak: boolean, desc: string } {
		let fishTankClientInfoS2C = this.getFishTankClientInfoByUuid(uuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);

		if (!upgradeCfg) {
			return { cost: null, isDoBreak: false, desc: "" };
		}

		let costs = upgradeCfg.costs;
		let breakOutCosts = upgradeCfg.breakOutCosts;
		if (costs || breakOutCosts) {
			let desc = "";
			// 是否突破了
			let isBreak = fishTankClientInfoS2C.fishTankUpGradeRecord?.contains(upgradeCfg.level) || false;
			let costLoader = null;
			let isDoBreak = false;
			if (breakOutCosts && !isBreak) {
				isDoBreak = true;
				desc = "突 破";
				costLoader = breakOutCosts.entites.get(0);
			} else {
				isDoBreak = false;
				desc = "升 级";
				costLoader = costs.entites.get(0);
			}

			return { cost: costLoader, isDoBreak: isDoBreak, desc: desc };
		} else {
			return { cost: null, isDoBreak: false, desc: "" };
		}
	}

	///////////////////////////////// 红点检测 ////////////////////////////////////

	private _checkFishTankRp() {
		let formationHeros = HeroModule.Ins.uuidListOnPos;
		for (let j = 0, lenJ = formationHeros.length; j < lenJ; j++) {
			let uuid = formationHeros[j]
			if (this._checkUpgradeByUuid(uuid) || this._checkFishTankPutIn(uuid)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * 指定uuid红点
	 * @param uuid 
	 * @returns 
	 */
	public checkFishTankRpByUuid(uuid: string) {
		if (this._checkUpgradeByUuid(uuid) || this._checkFishTankPutIn(uuid)) {
			return true;
		}
		return false;
	}

	/**
	 * 检测指定uuid置物坊是否可升级
	 * @param uuid 
	 * @returns 
	 */
	private _checkUpgradeByUuid(uuid: string) {
		let fishTankClientInfoS2C = this.getFishTankClientInfoByUuid(uuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);

		if (!upgradeCfg) {
			return false;
		}

		let costInfo = this.getUpgradeCostInfoByUuid(uuid);
		if (costInfo.cost) {
			let costLoader = costInfo.cost;
			if (EntityDataLoader.Ins.checkEnough([[costLoader.type, costLoader.code, costLoader.num]]) && upgradeCfg.nextLevel > 0) {
				return true;
			} else {
				return false;
			}
		} else {
			return false;
		}
	}

	/**
	 * 检查指定置物坊是否可以放入
	 * @param uuid 
	 * @returns 
	 */
	private _checkFishTankPutIn(uuid: string) {
		let fishTankClientInfoS2C = this.getFishTankClientInfoByUuid(uuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);

		if (!upgradeCfg) {
			return false;
		}

		for (let i = 0, len = upgradeCfg.fishCfg.length; i < len; i++) {
			let info: number[] = upgradeCfg.fishCfg[i];
			let type = info[0];
			let num = info[1];
			if (this.checkFishTankPutInOneType(uuid, type, num)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * 检查指定uuid置物坊中指定类型type鱼是否有空位
	 * @param uuid 
	 * @param type 
	 * @param num 
	 * @returns 
	 */
	public checkFishTankPutInOneType(uuid: string, type: number, num: number) {
		let fishTankClientInfoS2C = this.getFishTankClientInfoByUuid(uuid);
		let myFishList = this.getFishByType(type);
		let fishInfo1 = fishTankClientInfoS2C.fishInfos?.getValue(type);
		if (fishInfo1) {
			for (let pos = 1; pos <= num; pos++) {
				let uuid = this.getFishByPos(pos, fishInfo1.fishInfo);
				if (!uuid && myFishList.length > 0) {
					for (let i = 0, len = myFishList.length; i < len; i++) {
						let fishS2C = myFishList.get(i);
						if (!this.isInFishTank(fishS2C.uuid)) {
							return true;
						}
					}
				}
			}
			return false;
		} else {
			if (myFishList.length > 0) {
				// 背包中有该类型的鱼
				for (let i = 0, len = myFishList.length; i < len; i++) {
					let fish = myFishList.get(i);
					if (!this.isInFishTank(fish.uuid)) {
						// 该类型的鱼有可穿戴的情况下
						return true;
					}
				}
				// 该类型的鱼没有可穿戴
				return false;
			} else {
				return false;
			}
		}
	}

	//////////////////////////////////////////////////////////////////////////////


	public set fishTankClientInfo(fishTankClientInfo: List<FishTankClientInfo_FishTank_S2C>) {
		if (!fishTankClientInfo || fishTankClientInfo.length == 0) {
			return;
		}

		fishTankClientInfo.forEach((info: FishTankClientInfo_FishTank_S2C) => {
			// info.fishInfos = new Dictionary<number, FishInfos_FishTank_S2C>();

			// let fishInfo11 = new List<FishInfo_FishTank_S2C>();
			// fishInfo11.add({ pos: 1, uuid: "1" });
			// fishInfo11.add({ pos: 2, uuid: "5" });
			// let fishInfo12 = new FishInfos_FishTank_S2C();
			// fishInfo12.fishInfo = fishInfo11;
			// info.fishInfos.add(1, fishInfo12);

			// let fishInfo21 = new List<FishInfo_FishTank_S2C>();
			// fishInfo21.add({ pos: 1, uuid: "10" });
			// fishInfo21.add({ pos: 2, uuid: "6" });
			// let fishInfo22 = new FishInfos_FishTank_S2C();
			// fishInfo22.fishInfo = fishInfo21;
			// info.fishInfos.add(2, fishInfo22);

			// let fishInfo31 = new List<FishInfo_FishTank_S2C>();
			// fishInfo31.add({ pos: 1, uuid: "7" });
			// fishInfo31.add({ pos: 2, uuid: "9" });
			// let fishInfo32 = new FishInfos_FishTank_S2C();
			// fishInfo32.fishInfo = fishInfo31;
			// info.fishInfos.add(3, fishInfo32);

			this._fishTankClientInfo.add(info.heroUuid, info);
		});

		NoticeMgr.Ins.updateNotice(NoticeType.FishTankEntrance);
	}

}
