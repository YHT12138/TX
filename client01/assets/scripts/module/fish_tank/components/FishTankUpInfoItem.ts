import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { FishTankUpInfoItemVo } from "../vos/FishTankUpInfoItemVo";
import { ColorUtils } from "../../../extension/utils/ColorUtils";


const { ccclass, property } = cc._decorator;
@ccclass
export class FishTankUpInfoItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	item_bg: cc.Node = undefined;

	@property(cc.Node)
	jiantou_img: cc.Node = undefined;

	@property(GameLabel)
	info_lb_01: GameLabel = undefined;

	@property(GameLabel)
	info_lb_02: GameLabel = undefined;

	@property(GameLabel)
	info_lb_03: GameLabel = undefined;


	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishTankUpInfoItemVo;
	public get data(): FishTankUpInfoItemVo {
		return this._data;
	}
	public set data(data: FishTankUpInfoItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private _str2Pos: cc.Vec3;
	private _str3Pos: cc.Vec3;

	onLoad() {
		this._str2Pos = this.info_lb_02.node.position;
		this._str3Pos = this.info_lb_03.node.position;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			if (this.item_bg) {
				if (this._data.index % 2 == 0) {
					this.item_bg.active = false;
				} else {
					this.item_bg.active = true;
				}
			}

			// if (this._data.index > 0) {
			// 	this.info_lb_01.node.color = ColorUtils.hexToCCColor(0xffd7a3);
			// 	this.info_lb_02.node.color = ColorUtils.hexToCCColor(0xffd7a3);
			// 	this.info_lb_03.node.color = ColorUtils.hexToCCColor(0xf8cf76);
			// } else {
			// 	this.info_lb_01.node.color = ColorUtils.hexToCCColor(0xfa9f68);
			// 	this.info_lb_02.node.color = ColorUtils.hexToCCColor(0xfa9f68);
			// 	this.info_lb_03.node.color = ColorUtils.hexToCCColor(0xfa9f68);
			// }

			this.info_lb_01.string = this._data.str1;
			this.info_lb_02.string = this._data.str2;
			if (this.data.str3) {
				this.info_lb_03.string = this._data.str3;
				this.jiantou_img.active = true;
			} else {
				this.info_lb_03.string = "";
				this.jiantou_img.active = false;
			}

			if (this._data.isStr2Right) {
				this.info_lb_02.node.position = this._str3Pos;
			} else {
				this.info_lb_02.node.position = this._str2Pos;
			}
		}
	}

	onEnable() {
	}

	onDisable() {
	}
}
