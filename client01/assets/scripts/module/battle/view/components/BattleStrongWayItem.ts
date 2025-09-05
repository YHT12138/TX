import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { BattleStrongWayItemVo } from "../../vos/BattleStrongWayItemVo";
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleStrongWayItem")
export class BattleStrongWayItem extends BaseComponent implements IListItem {
	@property(CommonButtonComponent)
	go_btn: CommonButtonComponent = undefined;

	private _data?: any = undefined;

	public index: number = 0;

	get data(): BattleStrongWayItemVo {
		return this._data;
	}

	set data(data: BattleStrongWayItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private _dirty: boolean = false;

	start() {}

	onEnable() {
		this.go_btn.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
	}

	onDisable() {
		this.go_btn.removeListener(BtnEventType.OnTouchEnd, this.onClick, this);
	}

	onClick() {
		if (this._data) {
			if (this._data.clickFunc) {
				this._data.clickFunc();
			}
		}
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this.go_btn.setData(this.data.buttonData);
		}
	}
}
