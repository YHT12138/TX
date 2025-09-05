import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { CrystalTowerModule } from "../CrystalTowerModule";
import { CrystalTowerEventType } from "../types/CrystalTowerEventType";
import { CrystalTowerSmallItemVo } from "../vos/CrystalTowerSmallItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class CrystalTowerSmallItem extends BaseComponent {
	private BOTTOM_POS: number = 0;
	private TOP_POS: number = 0;

	@property(cc.Label)
	num_lb: cc.Label = undefined;

	@property(GameSprite)
	box_img: GameSprite = undefined;

	@property(cc.Node)
	red_point: cc.Node = undefined;

	@property(cc.Node)
	choose_bg: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CrystalTowerSmallItemVo;
	// 箱子缓动动画
	// private _boxFloatTw: cc.Tween = undefined;
	// private _boxResetTw: cc.Tween = undefined;

	public get data(): CrystalTowerSmallItemVo {
		return this._data;
	}
	public set data(data: CrystalTowerSmallItemVo) {
		this._data = data;
		this._dirty = true;
	}

	get isSelect(): boolean {
		return this._data.isSelect;
	}

	set isSelect(value: boolean) {
		if (value) {
			this.choose_bg.active = true;
			// this._boxFloatTw?.start();
		} else {
			this.choose_bg.active = false;
			// this._boxFloatTw?.stop();
			// this._boxResetTw?.start();
		}
		this._data.isSelect = value;
	}

	protected onLoad(): void {
		this.BOTTOM_POS = this.box_img.node.y;
		this.TOP_POS = this.BOTTOM_POS + 15;

		// this._boxFloatTw = cc.tween(this.box_img.node).repeatForever(cc.tween(this.box_img.node).to(1, { y: this.TOP_POS }).to(1, { y: this.BOTTOM_POS }));
		// this._boxResetTw = cc.tween(this.box_img.node).to(0.5, { y: this.BOTTOM_POS });
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			let boxLoader: IEntityDataLoader = this.data.cfg.costs.entites.get(0);
			// this.box_img.source = ResPathUtils.getTexturePath(`crystal_tower/ui/ui_atlas/${this.data.cfg.icon}`);
			this.box_img.source = `${boxLoader.icon}`;
			if (boxLoader.hasNum) {
				this.num_lb.string = `x${boxLoader.hasNum}`;
			} else {
				this.num_lb.string = `x0`;
			}

			// 红点
			this.red_point.active = boxLoader.hasNum >= boxLoader.num;
			// 选中效果
			this.choose_bg.active = this._data.isSelect;
			this.isSelect = this._data.isSelect;
		}
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}

	protected onDestroy(): void {
		// this._boxFloatTw?.stop();
		// this._boxResetTw?.stop();
		// this._boxFloatTw = undefined;
		// this._boxResetTw = undefined;
	}

	private onClick() {
		CrystalTowerModule.Ins.dispatchEvent(CrystalTowerEventType.ClickSmallBox, this.data.index);
	}
}
