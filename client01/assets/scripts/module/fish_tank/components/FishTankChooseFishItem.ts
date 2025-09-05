import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { FishTankChooseFishItemVo } from "../vos/FishTankChooseFishItemVo";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FishTankAttrItem } from "./FishTankAttrItem";
import { FishLO } from "../../../config/FishLO";
import { FishTankAttrItemVo } from "../vos/FishTankAttrItemVo";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { FishTankProxy } from "../../../proxy/proxy/FishTankProxy";
import { PutInFishTank_FishTank_C2S, TakeOutFishTank_FishTank_C2S } from "../../../proxy/proto/FishTankProto";
import { UIMgr } from "../../../core/manager/UIMgr";
import { FishTankChangeFishView } from "../FishTankChangeFishView";
import { FishingSimpleDetailView, FishingSimpleDetailViewVo } from "../../fishing/view/FishingSimpleDetailView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FishTankModule } from "../FishTankModule";
import { FishingBoxUpgradeLO } from "../../../config/FishingBoxUpgradeLO";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";


const { ccclass, property } = cc._decorator;
@ccclass
export class FishTankChooseFishItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	base_item_node: cc.Node = undefined;

	@property(GameLabel)
	fish_name_lb: GameLabel = undefined;

	@property(ListView)
	attr_list: ListView = undefined;

	@property(CommonButtonComponent)
	choose_btn: CommonButtonComponent = undefined;


	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishTankChooseFishItemVo;
	public get data(): FishTankChooseFishItemVo {
		return this._data;
	}
	public set data(data: FishTankChooseFishItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private _baseItem: BaseItem;

	onLoad() {
		this._baseItem = this.base_item_node.getComponent(BaseItem);
		this._baseItem.touchEnable = false;
		this.attr_list.setItemComponent(FishTankAttrItem);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let fishCfg = FishLO.get(this._data.fishS2C.code);
			this.fish_name_lb.string = fishCfg.name;

			let entityData: IEntityData = {
				type: EEntityType_Common_Enum.EEntityTypeFish,
				code: fishCfg.code,
				num: 1,
				uuid: this._data.fishS2C.uuid
			}
			let loader = EntityDataLoader.Ins.getDataLoader(entityData);
			this._baseItem.data = loader;

			// 属性
			let attrListData: FishTankAttrItemVo[] = [];
			this._data.fishS2C.attr.foreach((attrType: number, value: number) => {
				let attrName = GeneralConfig.getAttrName(attrType);
				let attrValue = GeneralConfig.getAttrValue(attrType, value);
				let vo = new FishTankAttrItemVo();
				vo.attrName = attrName;
				vo.attrValue = attrValue + GeneralConfig.getAttrSuffix(attrType);
				attrListData.push(vo);
			})
			this.attr_list.dataProvider = attrListData;
		}
	}

	onEnable() {
		this.choose_btn.addListener(BtnEventType.OnTouchEnd, this._onChooseClick, this);
		this.base_item_node.on(cc.Node.EventType.TOUCH_END, this._onBaseItemClick, this);
	}

	onDisable() {
		this.choose_btn.removeListener(BtnEventType.OnTouchEnd, this._onChooseClick, this);
		this.base_item_node.off(cc.Node.EventType.TOUCH_END, this._onBaseItemClick, this);
	}

	/**
	 * 选中鱼
	 */
	private _onChooseClick() {
		if (this._data.teamId) {
			let fishCfg = FishLO.get(this._data.fishS2C.code);
			BattleFormationModule.Ins.teamHeroChangeFish(this._data.teamId, this._data.heroUuid, fishCfg.type, this._data.pos, this._data.onPos ? '' : this._data.fishS2C.uuid)
		} else {
			if (this._data.onPos) {
				let c2s: TakeOutFishTank_FishTank_C2S = new TakeOutFishTank_FishTank_C2S();
				c2s.fishUuid = this._data.fishS2C.uuid;
				c2s.heroUuid = this._data.heroUuid;
				FishTankProxy.Ins.TakeOutFishTankRequest(c2s);
			} else {
				let c2s: PutInFishTank_FishTank_C2S = new PutInFishTank_FishTank_C2S();
				c2s.fishUuid = this._data.fishS2C.uuid;
				c2s.heroUuid = this._data.heroUuid;
				c2s.pos = this._data.pos;
				FishTankProxy.Ins.PutInFishTankRequest(c2s);
			}
		}

		UIMgr.Ins.close(FishTankChangeFishView);
	}

	private _onBaseItemClick() {
		let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
		let upgradeCfg = FishingBoxUpgradeLO.get(fishTankClientInfoS2C.level);
		let worldPoint = this.base_item_node.convertToWorldSpaceAR(cc.Vec3.ZERO);
		let addAttr = new Dictionary<number, number>();
		this._data.fishS2C.attr.foreach((type: number, num: number) => {
			if (upgradeCfg.attributeBonuses) {
				addAttr.add(type, num * (upgradeCfg.attributeBonuses / 10000));
			}
		})
		let vo: FishingSimpleDetailViewVo = {
			fishCode: this._data.fishS2C.code,
			posInfo: new cc.Vec4(worldPoint.x, worldPoint.y, worldPoint.z),
			attr: this._data.fishS2C.attr,
			addAttr: addAttr,
		}
		UIMgr.Ins.open(FishingSimpleDetailView, UILayerType.View, vo);
	}
}
