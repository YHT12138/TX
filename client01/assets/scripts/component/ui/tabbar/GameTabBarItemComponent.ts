import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { NoticeMgr } from "../../../module/notice/NoticeMgr";
import { ITabBarItemData } from "./TabBarComponent";


const { ccclass, property } = cc._decorator;

@ccclass
export class GameTabBarItemComponent extends BaseComponent {
	@property(GameSprite)
	iconSprite: GameSprite = undefined;

	@property(cc.Label)
	textLabel: cc.Label = undefined;

	@property(cc.String)
	textColorSelected: string = "";

	@property(cc.String)
	textColorNormal: string = "";

	@property(GameSprite)
	background: GameSprite = undefined;

	private _data: ITabBarItemData;

	setData(data: ITabBarItemData) {
		if (this._data && this._data.notice) {
			if (this._data.notice != data.notice) {
				NoticeMgr.Ins.removeNoticeListener(this._data.notice);
				NoticeMgr.Ins.addNoticeListener(data.notice, this.node, { x: 33, y: 32 });
				NoticeMgr.Ins.updateNotice(data.notice);
			}
		} else if (data.notice) {
			NoticeMgr.Ins.addNoticeListener(data.notice, this.node, { x: 33, y: 32 });
			NoticeMgr.Ins.updateNotice(data.notice);
		}
		this._data = data;
		this.updateWhenDataChanged();
	}

	onClickCallbackFromTabBar: (index: number) => void;

	updateWhenDataChanged() {
		if (this._data) {
			if (this.iconSprite) {
				if (this._data.isSelected) {
					if (this._data.iconSelect) {
						this.iconSprite.enabled = true;
						this.iconSprite.source = this._data.iconSelect;
					} else {
						this.iconSprite.enabled = false;
					}
				} else {
					if (this._data.icon) {
						this.iconSprite.source = this._data.icon;
						this.iconSprite.enabled = true;
					} else {
						this.iconSprite.enabled = false;
					}
				}
			}

			if (this.textColorSelected == "") {
				this.textColorSelected = "0x2A2A36";
				this.textColorNormal = "0x707281";
			}

			if (this.textLabel) {
				if (this._data.text) {
					this.textLabel.enabled = true;
					this.textLabel.string = i18n(this._data.text);
				} else {
					this.textLabel.enabled = false;
				}
				if (this._data.isSelected) {
					if (this.textColorSelected) {
						this.textLabel.node.color = ColorUtils.hexToCCColor(parseInt(this.textColorSelected, 16));
					}
				} else {
					if (this.textColorNormal) {
						this.textLabel.node.color = ColorUtils.hexToCCColor(parseInt(this.textColorNormal, 16));
					}
				}
			}

			if (this.background) {
				if (this._data.isSelected) {
					this.background.source = this._data.backgroundSelected || "";
				} else {
					this.background.source = this._data.background || "";
				}
			}
		}
	}

	private onItemClick() {
		if (this.onClickCallbackFromTabBar && this._data.index != undefined) {
			this.onClickCallbackFromTabBar(this._data.index);
		}
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onItemClick, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this.onItemClick, this);
		if (this._data && this._data.notice) {
			NoticeMgr.Ins.removeNoticeListener(this._data.notice);
		}
		this._data = undefined;
	}
}
