import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { DailyFortressRewardCompVo } from "../vos/DailyFortressRewardCompVo";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { EntityActionType } from "../../common/entites/types/EntityActionType";

const { ccclass, property } = cc._decorator;
@ccclass
export class DailyFortressRewardComp extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	base_item_node: cc.Node = undefined;

	@property(cc.Node)
	probability_img: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: DailyFortressRewardCompVo;
	public get data(): DailyFortressRewardCompVo {
		return this._data;
	}
	public set data(data: DailyFortressRewardCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private base_item: BaseItem = undefined;

	onLoad() {
		this.base_item = this.base_item_node.getComponent(BaseItem);
		this.base_item.touchEnable = true;
		this.base_item.actionType = EntityActionType.Detial;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this.base_item.data = this._data.entityData;
			this.probability_img.active = this._data.isShowPro;
		}
	}

	onEnable() {}

	onDisable() {}
}
