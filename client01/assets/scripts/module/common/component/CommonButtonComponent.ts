import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
const { ccclass, property, executeInEditMode } = cc._decorator;

export interface IButtonData {
	icon?: string;
	color?: number;
	label?: string;
	effect?: string; // 特效
	effectOffset?: []; // 特效offset
	clickFunc?: () => void;
}

@ccclass
@executeInEditMode
export class CommonButtonComponent extends GameButton {
	@property(GameSprite)
	spriteBg: GameSprite = undefined;

	@property(cc.Label)
	label?: cc.Label = undefined;

	@property(GameSprite)
	icon?: GameSprite = undefined;

	@property({ type: cc.Float, tooltip: "label位置" })
	labelPosY?: number = 0;

	private _data: IButtonData;

	@property
	private _color: number = BTN_COLOR.NONE;


	start() {
		if (this.spriteBg && this._color) {
			this.spriteBg.source = "";
			this.color = this._color;
		}
	}

	@property({ type: BTN_COLOR, tooltip: "按钮颜色", visible: true })
	set color(value: number) {
		this._color = value;
		if (!this.spriteBg) return;
		let source = "";
		let color = undefined;
		let colorOutLine = undefined
		this.isGrey = false;
		switch (value) {
			case BTN_COLOR.GREEN:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_lv');
				color = new cc.Color().fromHEX("#2A2A36");
				break;
			case BTN_COLOR.YELLOW:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_huangse');
				color = new cc.Color().fromHEX("#342310");
				if (this.label) this.label.node.color = color;
				break;
			case BTN_COLOR.GRAY:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_huise');
				color = new cc.Color().fromHEX("#2A2A36");
				break;
			case BTN_COLOR.PURPLE:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_zise');
				color = new cc.Color().fromHEX("#2A2A36");
				break;
			case BTN_COLOR.BLUE:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_lanse');
				color = new cc.Color().fromHEX("#2A2A36");
				break;
			case BTN_COLOR.RED:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_hongse');
				color = new cc.Color().fromHEX("#2A2A36");
				break;
			case BTN_COLOR.SMALL_BROWN:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_xiaoanniu');
				color = new cc.Color().fromHEX("#2a2a36");
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.SMALL_GREY:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_xiaoanniuhui');
				color = new cc.Color().fromHEX("#2a2a36");
				//colorOutLine = new cc.Color().fromHEX("#403731");
				break;
			case BTN_COLOR.SMALL_GREEN:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_xiaoanniulv');
				color = new cc.Color().fromHEX("#2a2a36");
				//colorOutLine = new cc.Color().fromHEX("#05290d");
				break;
			case BTN_COLOR.SMALL_RED:
				source = ResPathUtils.getCommonTexturePath('btn/common_btn_xiaoanniuhong');
				color = new cc.Color().fromHEX("#2a2a36");
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.BAG_YELLOW:
				source = ResPathUtils.getCommonTexturePath('btn/beibao6_btn_peiyang');
				// color = new cc.Color().fromHEX("#342310");
				// if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#05290d");
				break;
			case BTN_COLOR.BAG_YELLOW2:
				source = ResPathUtils.getCommonTexturePath('btn/beibao6_btn_up');
				// color = new cc.Color().fromHEX("#342310");
				// if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#05290d");
				break;
			case BTN_COLOR.BAG_BLUE:
				source = ResPathUtils.getCommonTexturePath('btn/beibao6_btn_peidai');
				color = new cc.Color().fromHEX("#e0dbd0");
				if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.HERO_YELLOW:
				source = ResPathUtils.getCommonTexturePath('btn/attribute_btn_jinjie_se');
				color = new cc.Color().fromHEX("#1d3968");
				if (this.label) this.label.node.color = color;
				// colorOutLine = new cc.Color().fromHEX("#05290d");
				break;
			case BTN_COLOR.HERO_BLUE:
				source = ResPathUtils.getCommonTexturePath('btn/attribute_btn_jinjie_di');
				// color = new cc.Color().fromHEX("#2a2a36");
				// if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.HERO_YELLOW2:
				source = ResPathUtils.getCommonTexturePath('btn/attribute_btn_jinjie');
				// color = new cc.Color().fromHEX("#2a2a36");
				// if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.HERO_YELLOW_2:
				source = ResPathUtils.getCommonTexturePath('btn/shangzheng_btn_jinjie');
				color = new cc.Color().fromHEX("#683a19");
				if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#05290d");
				break;
			case BTN_COLOR.HERO_BLUE_2:
				source = ResPathUtils.getCommonTexturePath('btn/shangzheng_btn_shenji');
				color = new cc.Color().fromHEX("#303541");
				if (this.label) this.label.node.color = color;
				//colorOutLine = new cc.Color().fromHEX("#291605");
				break;
			case BTN_COLOR.HERO_GRAY_2:
				source = ResPathUtils.getCommonTexturePath('btn/shangzheng_btn_shenji_di');
				color = new cc.Color().fromHEX("#32302e");
				break;
			case BTN_COLOR.TASK_DAILY:
				source = ResPathUtils.getCommonTexturePath('btn/renwu_btn_qiawang');
				color = new cc.Color().fromHEX("#342310");
				if (this.label) this.label.node.color = color;
				break;
			case BTN_COLOR.TASK_DAILY2:
				source = ResPathUtils.getCommonTexturePath('btn/renwu_btn_weidacheng');
				color = new cc.Color().fromHEX("#cfcecd");
				if (this.label) this.label.node.color = color;
				break;
			case BTN_COLOR.SHOP_DAILY1:
				source = ResPathUtils.getCommonTexturePath('btn/heishi_btn');
				color = new cc.Color().fromHEX("#342310");
				if (this.label) this.label.node.color = color;
				break;
			case BTN_COLOR.SHOP_DAILY2:
				source = ResPathUtils.getCommonTexturePath('btn/heishi_btn_se');
				color = new cc.Color().fromHEX("#342310");
				if (this.label) this.label.node.color = color;
				break;
			case BTN_COLOR.ACTIVITY1:
				source = ResPathUtils.getCommonTexturePath('btn/yewai5_btn_jiesuo1');
				color = new cc.Color().fromHEX("#F8E7B7");
				if (this.label) this.label.node.color = color;
				break;

		}
		this.spriteBg.source = source;
		if (color && this.label) {
			//this.label.node.color = color;
		}

		if (colorOutLine) {
			let c = this.label.getComponent(cc.LabelOutline)
			if (!c)
				c = this.label.addComponent(cc.LabelOutline)
			c.color = colorOutLine
		}
		if (this.labelPosY) {
            this.label.node.y = this.labelPosY;
        }
		this._onColorChange();
	}

	get color(): number {
		return this._color;
	}

	set btnColor(value: number) {
		this.color = value;
	}

	get string() {
		return this.label.string;
	}
	set string(value: string) {
		if (this.label) this.label.string = value;
	}

	setData(data: IButtonData) {
		this._data = data;
		this.updateWhenDataChanged();
	}

	setIcon(icon: string) {
		if (null == this.icon) {
			return;
		}
		this.icon.source = icon;
	}

	updateWhenDataChanged() {
		if (this._data) {
			if (this._data.icon && this._data.icon != "") {
				this.setIcon(this._data.icon);
			}
			if (this._data.color) {
				this.color = this._data.color;
			}
			if (this.label) {
				if (!!this._data.label) {
					this.string = this._data.label;
				} else {
					this.string = "";
				}
			}
		}
	}

	/**
	 * 按钮颜色变化
	 */
	protected _onColorChange() {

	}

}
