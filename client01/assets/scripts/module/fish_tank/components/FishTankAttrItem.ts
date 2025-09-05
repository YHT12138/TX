import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { FishTankAttrItemVo } from "../vos/FishTankAttrItemVo";


const { ccclass, property } = cc._decorator;
@ccclass
export class FishTankAttrItem extends BaseComponent implements IListItem {
	index: number;

	@property(GameLabel)
	attr_name_lb: GameLabel = undefined;

	@property(GameLabel)
	attr_value_lb: GameLabel = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishTankAttrItemVo;
	public get data(): FishTankAttrItemVo {
		return this._data;
	}
	public set data(data: FishTankAttrItemVo) {
		this._data = data;
		this._dirty = true;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.attr_name_lb.string = this._data.attrName;
			this.attr_value_lb.string = this._data.attrValue;
		}
	}

	onEnable() {
	}

	onDisable() {
	}
}
