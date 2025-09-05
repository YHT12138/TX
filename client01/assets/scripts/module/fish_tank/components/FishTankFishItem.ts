import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { FishTankFishItemVo } from "../vos/FishTankFishItemVo";
import { FishTankAttrItem } from "./FishTankAttrItem";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { FishTankModule } from "../FishTankModule";
import { FishTankClientInfo_FishTank_S2C } from "../../../proxy/proto/FishTankProto";
import { FishingModule } from "../../fishing/FishingModule";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { FishTankAttrItemVo } from "../vos/FishTankAttrItemVo";
import { UIMgr } from "../../../core/manager/UIMgr";
import { FishTankChangeFishView } from "../FishTankChangeFishView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FishTankChangeFishViewVo } from "../vos/FishTankChangeFishViewVo";
import { FishingBoxUpgradeLO } from "../../../config/FishingBoxUpgradeLO";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";


const { ccclass, property } = cc._decorator;
@ccclass
export class FishTankFishItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	base_item_node: cc.Node = undefined;

	@property(GameLabel)
	fish_name_lb: GameLabel = undefined;

	@property(ListView)
	attr_list: ListView = undefined;

	@property(GameButton)
	change_btn: GameButton = undefined;

	@property(cc.Node)
	click_lb: cc.Node = undefined;

	@property(cc.Node)
	unlock_tip_gp: cc.Node = undefined;

	@property(GameLabel)
	unlock_tip_lb: GameLabel = undefined;

	@property(cc.Node)
	lock_img: cc.Node = undefined;


	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishTankFishItemVo;
	public get data (): FishTankFishItemVo {
		return this._data;
	}
	public set data (data: FishTankFishItemVo) {
		this._data = data;
		this._dirty = true;
	}
	// 当前鱼
	private _curFish: Fish_GameDef_S2C = null;

	private _baseItem: BaseItem;

	onLoad () {
		this._baseItem = this.base_item_node.getComponent(BaseItem);
		this._baseItem.touchEnable = false;
		this.attr_list.setItemComponent(FishTankAttrItem);
	}

	update () {
		if (this._dirty) {
			this._dirty = false;

			if (this._data.isNull) {
				this.lock_img.active = true;
				this.node.opacity = 0;
			} else {
				this.node.opacity = 255;
				this.lock_img.active = false;

				this.change_btn.node.active = false;
				this.attr_list.node.active = false;
				this.fish_name_lb.node.parent.active = false;
				this.base_item_node.active = false;
				this.unlock_tip_gp.active = false;
				this.click_lb.active = false;

				let curLevel = this._getCurFishTankLevel();
				if (curLevel < this._data.unlockLevel) {
					this.lock_img.active = true;
					this.unlock_tip_gp.active = true;
					this.unlock_tip_lb.string = i18n`置物坊达到${this._data.unlockLevel}级开启`;
				} else {
					this._curFish = null;
					if (this._data.justShowFish) {
						this._curFish = this._data.showFish;
					} else {
						if (this._data.teamId) {
							let uuidInfo = BattleFormationModule.Ins.getTeamHeroMainFishUuidsInfo(this._data.teamId, this._data.heroUuid);
							let uuids = uuidInfo.getValue(this._data.fishType);
							let targetUuid = uuids?.[this._data.pos];
							if (targetUuid) {
								this._curFish = FishingModule.Ins.getFish(targetUuid);
							}
						} else {
							let fishTankClientInfoS2C: FishTankClientInfo_FishTank_S2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
							let curTypeFish = fishTankClientInfoS2C.fishInfos?.getValue(this._data.fishType);
							if (curTypeFish?.fishInfo) {
								let fishInfo = FishTankModule.Ins.getFishByPos(this._data.pos, curTypeFish.fishInfo);
								if (fishInfo?.uuid) {
									let fishUuid = fishInfo.uuid;
									this._curFish = FishingModule.Ins.getFish(fishUuid);
								}
							}
						}
					}

					if (this._curFish) {
						this.base_item_node.active = true;
						this.attr_list.node.active = true;
						this.change_btn.node.active = true;
						this.fish_name_lb.node.parent.active = true;

						let curLevelUpgradeCfg = FishingBoxUpgradeLO.get(curLevel);

						// baseitem
						let data: IEntityData = {
							type: EEntityType_Common_Enum.EEntityTypeFish,
							code: this._curFish.code,
							num: 1,
						}
						let fishLoader = EntityDataLoader.Ins.getDataLoader(data);
						this._baseItem.data = fishLoader;

						this.fish_name_lb.string = fishLoader.name;


						// 属性
						let attrListData: FishTankAttrItemVo[] = [];
						this._curFish.attr.foreach((attrType: number, value: number) => {
							let attrName = GeneralConfig.getAttrName(attrType);
							let attrValue = ((value + curLevelUpgradeCfg.attributeBonuses / 10000) * (1 + (this._data.breederAttrValue / 10000)))
							attrValue = GeneralConfig.getAttrValue(attrType, attrValue);
							let vo = new FishTankAttrItemVo();
							vo.attrName = attrName;
							vo.attrValue = attrValue + GeneralConfig.getAttrSuffix(attrType);
							attrListData.push(vo);
						})
						this.attr_list.dataProvider = attrListData;
					} else {
						this.click_lb.active = true;
					}

					if (this._data.justShowFish) {
						this.change_btn.node.active = false;
						this.click_lb.active = false;
					}
				}
			}
		}
	}

	onEnable () {
		this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onClickItemHandler, this);
		this.change_btn.addListener(BtnEventType.OnTouchEnd, this._onClickItemHandler, this);
	}

	onDisable () {
		this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onClickItemHandler, this);
		this.change_btn.removeListener(BtnEventType.OnTouchEnd, this._onClickItemHandler, this);
	}

	/**
	 * 点击item
	 */
	private _onClickItemHandler () {
		if (this._data.justShowFish) return;

		let curLevel = this._getCurFishTankLevel();
		if (curLevel < this._data.unlockLevel) {
			return;
		}
		let vo = new FishTankChangeFishViewVo();
		vo.fishType = this._data.fishType;
		vo.fishUuid = this._curFish ? this._curFish.uuid : "";
		vo.heroUuid = this._data.heroUuid;
		vo.pos = this._data.pos;
		vo.teamId = this._data.teamId;
		UIMgr.Ins.open(FishTankChangeFishView, UILayerType.View, vo);
	}

	private _getCurFishTankLevel (): number {
		if (this._data.justShowFish) {
			return this._data.showFishTankLevel || 1;
		} else {
			if (this._data.teamId) {
				return BattleFormationModule.Ins.getTeamHeroFishTankLevel(this._data.teamId, this._data.heroUuid);
			} else {
				let fishTankClientInfoS2C: FishTankClientInfo_FishTank_S2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
				return fishTankClientInfoS2C?.level ?? 1;
			}
		}
	}
}
