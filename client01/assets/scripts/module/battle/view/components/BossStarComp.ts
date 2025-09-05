import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { BossStarCompVo } from "../../vos/BossStarCompVo";

const { ccclass, property, menu} = cc._decorator;

@ccclass
@menu("业务组件/Battle/BossStarComp")
export class BossStarComp extends BaseComponent {
	@property(cc.Node)
	root: cc.Node = undefined;

	@property(GameSprite)
	starImg: GameSprite = undefined;

	@property(cc.Label)
	starNum: cc.Label = undefined;

	// 数据脏标志
	private _dirty: boolean;

	private _data: BossStarCompVo;

	public get data(): BossStarCompVo {
		return this._data;
	}

	public set data(data: BossStarCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private _aniTw: cc.Tween;
	update() {
		if (this._dirty) {
			this._dirty = false;
			this.starImg.source = this.data.iconRes;
			if (this.data.stage < 3) {
				this.starNum.node.active = false;
			} else {
				this.starNum.node.active = true;
				this.starNum.string = this.data.starLevel + "";
			}

			this._clearAniTw();
			this._aniTw = cc.tween(this.root).set({ scale: 2.5, opacity: 0 }).to(0.1, { scale: 1, opacity: 255 }).start();
		}
	}

	onEnable() {}

	onDisable() {
		this._clearAniTw();
	}

	private _clearAniTw() {
		if (this._aniTw) {
			this._aniTw.stop();
			this._aniTw = undefined;
		}
	}
}
