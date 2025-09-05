import { UIMgr } from "../../../core/manager/UIMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SClientCost_GameDef_S2C, SClientRewardPreview_GameDef_S2C, SClientReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "./base/IEntityData";
import { RewardList } from "./base/RewardList";
import { ServerCostList } from "./base/ServerCostList";
import { ServerRewardList } from "./base/ServerRewardList";
import { EntityDataLoader } from "./EntityDataLoader";
import { CommonRewardPreviewView } from "./view/CommonRewardPreviewView";
import { CommonRewardView } from "./view/CommonRewardView";
import { EntityLO } from "./vos/EntityLO";
import { IEntityParser } from "./parsers/IEntityParser";
import { IEntityDataLoader } from "./loader/IEntityDataLoader";
import { PropertyColorLO } from "../../../config/PropertyColorLO";
import { LogMgr } from "../../../extension/log/LogMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ICommonRewardData } from "./view/ICommonRewardData";
import { ItemLO } from "../../../config/ItemLO";

/**
 * @description:
 * @author: Zeros
 */
@RefClass
export class EntityDataParser {
	private static _Ins: EntityDataParser;
	public static get Ins(): EntityDataParser {
		if (this._Ins == null) {
			this._Ins = new EntityDataParser();
		}

		if (this._Ins.preproccessCfg.length == 0) {
			PropertyColorLO.store.forEach((cfg: PropertyColorLO) => {
				if (this._Ins.preproccessCfg.contains(cfg.type)) {
					let codeMap = this._Ins.preproccessCfg.getValue(cfg.type);

					if (codeMap.contains(cfg.code)) {
						codeMap.getValue(cfg.code).add(cfg.color, cfg);
					} else {
						let colorMap = new Dictionary<number, PropertyColorLO>();
						colorMap.add(cfg.color, cfg);

						codeMap.add(cfg.code, colorMap);
					}
				} else {
					let colorMap = new Dictionary<number, PropertyColorLO>();
					colorMap.add(cfg.color, cfg);

					let codeMap = new Dictionary<number, Dictionary<number, PropertyColorLO>>();
					codeMap.add(cfg.code, colorMap);

					this._Ins.preproccessCfg.add(cfg.type, codeMap);
				}
			});
		}

		return this._Ins;
	}

	private constructor() {
		EntityDataParser._registerConfigs.foreach((type, value) => {
			this._parsers.add(type, value);
		});
		EntityDataParser._registerConfigs.clear();
	}

	private _parsers: Dictionary<EEntityType_Common_Enum, any> = new Dictionary<EEntityType_Common_Enum, any>();
	//存储所有config的构造函数
	private static _registerConfigs: Dictionary<number, new () => IEntityParser> = new Dictionary();
	public static registerConfig(code: EEntityType_Common_Enum, constructFunc: new () => IEntityParser) {
		EntityDataParser._registerConfigs.setValue(code, constructFunc);
	}
	// 预处理 货币表 数据 <type,<code, <color, cfg>>>
	public preproccessCfg: Dictionary<number, Dictionary<number, Dictionary<number, PropertyColorLO>>> = new Dictionary<number, Dictionary<number, Dictionary<number, PropertyColorLO>>>();

	/**
	 * @description: 初始化
	 */
	public loadCacheData() { }

	/**
	 * @description: 基于服务端奖励数据获取奖励对象
	 * @param rewardInfo
	 */
	public getRewardFromSClientReward(rewardInfo: SClientReward_GameDef_S2C): ServerRewardList | undefined {
		if (!rewardInfo) {
			return undefined;
		}

		let rewardList: ServerRewardList = PoolMgr.Ins.impl(ServerRewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeMoney, rewardInfo.money, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeExp, rewardInfo.exp, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeItem, rewardInfo.items, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeHero, rewardInfo.heros, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeEquip, rewardInfo.equips, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeHeroArtifact, rewardInfo.heroArtifacts, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeRune, rewardInfo.runes, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeMagical, rewardInfo.magicals, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeDerma, rewardInfo.heroDermas, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeSummonerDerma, rewardInfo.summonerDermas, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeGuildIcon, rewardInfo.summonerDermas, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeGuildAvatar, rewardInfo.summonerDermas, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeFish, rewardInfo.fishes, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeSummonerTitle, rewardInfo.summonerTitles, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeFrame, rewardInfo.frames, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeVehicle, rewardInfo.vehicles, rewardList);
		rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeSoulJade, rewardInfo.soulJade, rewardList);
		//rewardList = this.parseGetRewardList(EEntityType_Common_Enum.EEntityTypeHalo, rewardInfo.halos, rewardList);


		return rewardList;
	}

	/**
	 * @description: 基于服务端扣费数据获取奖励对象
	 * @param costInfo
	 */
	public getCostFromSClientCost(costInfo: SClientCost_GameDef_S2C): ServerCostList | undefined {
		if (!costInfo) {
			return undefined;
		}

		let costList: ServerCostList = PoolMgr.Ins.impl(ServerCostList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeMoney, costInfo.money, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeExp, costInfo.exp, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeItem, costInfo.items, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeHero, costInfo.heroUuids, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeEquip, costInfo.equips, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeHeroArtifact, costInfo.heroArtifacts, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeRune, costInfo.runes, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeMagical, costInfo.magicals, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeDerma, costInfo.heroDermas, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeSummonerDerma, costInfo.summonerDermas, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeGuildIcon, costInfo.summonerDermas, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeGuildAvatar, costInfo.summonerDermas, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeFish, costInfo.fisheUuids, costList);
		costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeSoulJade, costInfo.soulJade, costList);
		// costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeFrame, costInfo., costList);
		//costList = this.parseGetCostList(EEntityType_Common_Enum.EEntityTypeHalo, costInfo.halos, costList);




		return costList.parsers.length > 0 ? costList : undefined;
	}

	/**
	 * 处理奖励和消耗
	 * @param rewardInfo 奖励信息
	 * @param costInfo 消耗信息
	 * @param isShowRewardView 是否打开奖励界面(默认打开)
	 */
	public handleClientRewardAndCost(rewardInfo?: SClientReward_GameDef_S2C | List<SClientReward_GameDef_S2C>, costInfo?: SClientCost_GameDef_S2C,
		isShowRewardView: boolean = true, isNormal: boolean = true, paramExt?: ICommonRewardData) {
		if (costInfo) {
			let costList = this.getCostFromSClientCost(costInfo);
			costList && costList.handleClientCost();
		}

		if (rewardInfo) {
			// 获取 serverRewardList
			let serverRewardList: ServerRewardList = null;
			if (rewardInfo instanceof List) {
				serverRewardList = new ServerRewardList();
				rewardInfo.forEach((clientRewardS2c: SClientReward_GameDef_S2C) => {
					this.getRewardFromSClientReward(clientRewardS2c).parsers.forEach((parser: IEntityParser) => {
						serverRewardList.addParser(parser);
					});
				});
			} else {
				serverRewardList = this.getRewardFromSClientReward(rewardInfo);
			}
			
			if (serverRewardList && serverRewardList.length > 0) {
				if (isShowRewardView) {
					// 打开奖励界面时等关闭再结算
					let list = this.processRewardList(serverRewardList.rewardList);

					if (list.showOnPop.length > 0 && list.showOnPopParserIndexList.length > 0) {
						list.showOnPop.entites.forEach((loader: IEntityDataLoader, index: number) => {
							PopMgr.Ins.addRewardMsg(loader);

							let parserIndex = list.showOnPopParserIndexList.get(index);
							serverRewardList.parsers.get(parserIndex).handleClientReward();
						});
					}

					if (list.showOnView.length > 0 && list.showOnViewParserIndexList.length > 0) {
						let showOnViewServerRewardList = new ServerRewardList();
						list.showOnView.entites.forEach((loader: IEntityDataLoader, index: number) => {
							let parserIndex = list.showOnViewParserIndexList.get(index);
							let parser = serverRewardList.parsers.get(parserIndex);
							showOnViewServerRewardList.addParser(parser);
						});

						let param: ICommonRewardData = {
							entityList: list.showOnView,
							serverReward: showOnViewServerRewardList,
							rewardTip : paramExt?.rewardTip,
							entityListShow : paramExt?.entityListShow
						}
						let layerType = UILayerType.View
						if (paramExt?.specialLayer) {
							layerType = paramExt.specialLayer
						}
						UIMgr.Ins.open(CommonRewardView, layerType, param);
					}
				} else {
					serverRewardList.handleClientReward(isNormal);
				}
			}
		}
	}

	public handleClientRewardPreviewAndCost(rewardInfo?: SClientRewardPreview_GameDef_S2C, costInfo?: SClientCost_GameDef_S2C, isShowRewardView: boolean = true): RewardList {
		if (rewardInfo) {
			let list = new List<IEntityData>();
			rewardInfo.rewards.forEach((e) => {
				list.push(new EntityLO(e.type || 0, e.code || 0, e.num || 0));
			});
			let rewardList = EntityDataLoader.Ins.getRewardList(list);
			if (isShowRewardView) {
				let list: { showOnView: RewardList; showOnPop: RewardList } = this.processRewardList(rewardList);
				UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: list.showOnView });
			}
			return rewardList;
		}
	}

	/**
	 * 处理奖励（区别飘字展示和奖励界面展示）
	 * @param rewardList
	 * @returns showOnView: 奖励界面展示; showOnPop: 飘字展示;
	 */
	public processRewardList(rewardList: RewardList): { showOnView: RewardList; showOnPop: RewardList, showOnViewParserIndexList: List<number>, showOnPopParserIndexList: List<number> } {
		let showOnViewList = new RewardList();
		let showOnPopList = new RewardList();
		// 下列数据记录parser的下标，处理结算时用
		let showOnViewParserIndexList = new List<number>();
		let showOnPopParserIndexList = new List<number>();

		rewardList.entites.forEach((entity: IEntityDataLoader, index: number) => {
			if (entity.type == EEntityType_Common_Enum.EEntityTypeExp) {
				let cfg = this.preproccessCfg.getValue(entity.type)?.getValue(entity.code)?.getValue(entity.color);
				if (cfg) {
					// cfg.showType == 1表示飘字展示
					if (Number(cfg.showType) == 1) {
						showOnPopList.addEntity(entity);
						showOnPopParserIndexList.add(index);
					} else {
						showOnViewList.addEntity(entity);
						showOnViewParserIndexList.add(index);
					}
				} else {
					LogMgr.logWarning("[EntityDataParser.processRewardList]", `找不到配置 type=${entity.type} code=${entity.code}`);
				}
			} else if (entity.type == EEntityType_Common_Enum.EEntityTypeItem) {
				let cfg = ItemLO.get(entity.code);
				if (cfg) {
					// cfg.showType == 1表示飘字展示
					if (Number(cfg.showType) == 1) {
						showOnPopList.addEntity(entity);
						showOnPopParserIndexList.add(index);
					} else {
						showOnViewList.addEntity(entity);
						showOnViewParserIndexList.add(index);
					}
				} else {
					LogMgr.logWarning("[EntityDataParser.processRewardList]", `找不到配置 type=${entity.type} code=${entity.code}`);
				}
			} else {
				showOnViewList.addEntity(entity);
				showOnViewParserIndexList.add(index);
			}
		});

		return { showOnView: showOnViewList, showOnPop: showOnPopList, showOnViewParserIndexList: showOnViewParserIndexList, showOnPopParserIndexList: showOnPopParserIndexList };
	}

	private parseGetRewardList(type: EEntityType_Common_Enum, rewards: List<any>, rewardList: ServerRewardList) {
		let parser = this._parsers.getValue(type);
		if (parser) {
			parser.getRewardList(rewards, rewardList);
		}
		return rewardList;
	}
	private parseGetCostList(type: EEntityType_Common_Enum, rewards: List<any>, costList: ServerCostList) {
		let parser = this._parsers.getValue(type);
		if (parser) {
			parser.getCostList(rewards, costList);
		}
		return costList;
	}
}
