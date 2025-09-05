import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { CanyonBuffListItemVo } from "../vos/CanyonBuffListItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class CanyonBuffListItem extends BaseComponent implements IListItem {
	index: number;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CanyonBuffListItemVo;
	public get data(): CanyonBuffListItemVo {
		return this._data;
	}
	public set data(data: CanyonBuffListItemVo) {
		this._data = data;
		this._dirty = true;
	}

	protected onLoad(): void {}

	onEnable() {}

	update() {
		if (this._dirty) {
			this._dirty = false;
		
		}
	}

	onDisable() {}

	protected onDestroy(): void {}
}
