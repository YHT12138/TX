import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { FishTankFishSwimCmpVo } from "../vos/FishTankFishSwimCmpVo";
import { List } from "../../../extension/basecore/List";
import { resource } from "../../../extension/resources/ResourceManager";
import { FishTankModule } from "../FishTankModule";
import { FishInfos_FishTank_S2C, FishInfo_FishTank_S2C } from "../../../proxy/proto/FishTankProto";
import { FishingModule } from "../../fishing/FishingModule";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { FishModelComponent } from "../../fishing/component/FishModelComponent";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { FishLO } from "../../../config/FishLO";


const { ccclass, property } = cc._decorator;
@ccclass
export class FishTankFishSwimCmp extends BaseComponent implements IListItem {
	private readonly FishNum: number = 4;
	private readonly FishScale: number = 0.36;

	index: number;

	@property(cc.Node)
	fish_tank_gp: cc.Node = undefined;

	// 鱼游动tween缓存
	private tweentList: List<cc.Tween> = new List<cc.Tween>();
	// 鱼节点缓存
	private fishObjectList: List<cc.Node> = new List<cc.Node>();
	//
	private _loader: number = 0;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishTankFishSwimCmpVo;
	public get data(): FishTankFishSwimCmpVo {
		return this._data;
	}
	public set data(data: FishTankFishSwimCmpVo) {
		this._data = data;
		this._dirty = true;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._loadFish();
		}
	}

	/**
	 * 鱼游动
	 */
	private _loadFish() {
		this._clearFishTank();
		this._stopLoad();

		this._loader = resource.ResourceManager.sInstance.load("fishing/prefabs/fishModel", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
			if (err != null) {
				this.logError("FishModel加载失败");
				this._loader = 0;
				return;
			}

			// FishingModule.Ins.fishList.forEach((fishS2C: Fish_GameDef_S2C) => {
			// 	if (this.fishObjectList.length < 2) {
			// 		// let uuid = fishS2C.uuid;	
			// 		// let fishS2C = FishingModule.Ins.getFish(uuid);
			// 		let scale = 0.5;
			// 		let fish = cc.instantiate(prefab)
			// 		this.fish_tank_gp.addChild(fish);
			// 		let randomX = RandomUtils.getRandomInt(0, this.fish_tank_gp.width);
			// 		let randomY = RandomUtils.getRandomInt(0, this.fish_tank_gp.height);
			// 		fish.position = cc.v3(randomX, randomY, 0)
			// 		fish.scale = scale;
			// 		let fishModel = fish.getComponent(FishModelComponent);
			// 		fishModel.data = fishS2C.code;
			// 		fishModel.loadCompletedHandle = () => {
			// 			fishModel.node.width *= scale;
			// 			fishModel.node.height *= scale;
			// 		}
			// 		FishTankModule.Ins.getRandomFish(fish, this.fish_tank_gp, this.tweentList, [-40, 40]);
			// 		this.fishObjectList.push(fish);
			// 	}
			// });

			let fishStore = new Dictionary<number, List<Fish_GameDef_S2C>>();
			if (this._data.showFish) {
				this._data.showFish.foreach((type, info) => {
					info.foreach((pos, fish) => {
						if (fishStore.contains(type)) {
							fishStore.getValue(type).add(fish);
						} else {
							fishStore.add(type, new List<Fish_GameDef_S2C>().add(fish));
						}
					})
				});
			} else {
				let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
				fishTankClientInfoS2C.fishInfos?.foreach((type: number, info: FishInfos_FishTank_S2C) => {
					info?.fishInfo?.forEach((info: FishInfo_FishTank_S2C) => {
						let uuid = info.uuid;
						let fishS2C = FishingModule.Ins.getFish(uuid);
						if (fishStore.contains(type)) {
							fishStore.getValue(type).add(fishS2C);
						} else {
							fishStore.add(type, new List<Fish_GameDef_S2C>().add(fishS2C));
						}
					});
				});
			}

			// 排序
			fishStore.foreach((type: number, fishList: List<Fish_GameDef_S2C>) => {
				fishList.sort((a, b) => {
					let aFishCfg = FishLO.get(a.code);
					let bFishCfg = FishLO.get(b.code);
					return bFishCfg.color - aFishCfg.color;
				});
			});

			// 取鱼
			let fishNum = this.FishNum;
			let fishInfoList = new List<Fish_GameDef_S2C>();
			while (fishNum > 0) {
				let emptyNum = 0;
				fishStore.foreach((type: number, fishList: List<Fish_GameDef_S2C>) => {
					if (fishList.length == 0) {
						emptyNum++;
					}
				});
				if (emptyNum == fishStore.length) {
					break;
				}

				for (let i = 0, len = fishStore.length; i < len; i++) {
					let fishList: List<Fish_GameDef_S2C> = fishStore.getValueByIndex(i);
					if (fishList?.length > 0) {
						fishNum--;
						fishInfoList.add(fishList.pop());
						if (fishNum == 0) {
							break;
						}
					}
				}
			}

			// 创建鱼
			fishInfoList.forEach((fishS2C: Fish_GameDef_S2C) => {
				let fish = cc.instantiate(prefab)
				this.fish_tank_gp.addChild(fish);
				let randomX = RandomUtils.getRandomInt(0, this.fish_tank_gp.width);
				let randomY = RandomUtils.getRandomInt(0, this.fish_tank_gp.height);
				fish.position = cc.v3(randomX, randomY, 0)
				fish.scale = this.FishScale;
				let fishModel = fish.getComponent(FishModelComponent);
				fishModel.data = fishS2C.code;
				
				fishModel.node.width *= this.FishScale;
				fishModel.node.height *= this.FishScale;
				FishTankModule.Ins.getRandomFish(fish, this.fish_tank_gp, this.tweentList, [-40, 40]);

				this.fishObjectList.push(fish);
			});
		})
	}

	onEnable() {
	}

	onDisable() {
		this._stopLoad();
		this._clearFishTank();
	}

	private _stopLoad() {
		if (this._loader) {
			resource.ResourceManager.sInstance.stopLoad(this._loader);
			this._loader = 0;
		}
	}

	private _clearFishTank() {
		while (this.tweentList.length > 0) {
			this.tweentList.pop().stop();
		}
		while (this.fishObjectList.length > 0) {
			this.fishObjectList.pop().destroy();
		}
	}
}
