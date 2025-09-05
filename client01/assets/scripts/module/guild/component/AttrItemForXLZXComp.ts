import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";

export interface AttrItemForXLZXCompData {
	attrIcon?: string;
	curAttrStr: string;
	nextAttrStr: string;
	isMax: boolean;
}

const { ccclass, property } = cc._decorator;
@ccclass
export class AttrItemForXLZXComp extends BaseComponent implements IListItem {
	@property(GameSprite)
	attrIcon: GameSprite = undefined;

	@property(cc.Label)
	curAttrLb: cc.Label = undefined;

	@property(cc.Node)
	addIcon: cc.Node = undefined;

	@property(cc.Label)
	nextAttrLb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: AttrItemForXLZXCompData;
	public get data(): AttrItemForXLZXCompData {
		return this._data;
	}
	public set data(data: AttrItemForXLZXCompData) {
		this._data = data;
		this._dirty = true;
	}

	index: number;
	isSelect?: boolean;

	onLoad() {}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._dataChange();
		}
	}

	private _dataChange() {
		this.nextAttrLb.node.active = true;
		if (this._data.isMax) {
			this.nextAttrLb.node.active = false;
		} else {
			this.nextAttrLb.string = this._data.nextAttrStr;
		}
		this.curAttrLb.string = this._data.curAttrStr;

		if (this.attrIcon) {
			this.attrIcon.node.active = false;
			if (null != this.data.attrIcon) {
				this.attrIcon.node.active = true;
				this.attrIcon.source = this.data.attrIcon;
			}
		}
	}

	onDestroy() {}
}
