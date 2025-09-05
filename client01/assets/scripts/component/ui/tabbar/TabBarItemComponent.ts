import { BaseComponent } from "../../../extension/components/BaseComponent";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { NoticeMgr } from "../../../module/notice/NoticeMgr";
import { ITabBarItemData } from "./TabBarComponent";
const { ccclass, property, requireComponent } = cc._decorator;

@ccclass
@requireComponent(GameButton)
export class TabBarItemComponent extends BaseComponent {
	@property(GameSprite)
	iconSprite: GameSprite = undefined;

	@property(cc.Label)
	textLabel: cc.Label = undefined;

	@property(cc.String)
	textColorSelected: string = "";

	@property(cc.String)
	textColorNormal: string = "";

	@property(cc.String)
	textOutlineColorSelected: string = "";

	@property(cc.String)
	textOutlineColorNormal: string = "";

	@property(GameSprite)
	backgroundSprite: GameSprite = undefined;

	@property(GameSprite)
	foregroundSprite: GameSprite = undefined;

	@property(cc.Node)
	noticeParent: cc.Node = undefined;

	@property(cc.Node)
	allNode: cc.Node = undefined;

	@property(GameSpine)
	spine: GameSpine = undefined;

	@property
	touchEnableWhenSelected: boolean = true;

	private btnComp: GameButton = undefined;

	private tween: cc.Tween<cc.Node>;
	private originY: number = undefined;

	index: number;

	private _data: ITabBarItemData;
	setData(data: ITabBarItemData) {
		if (this.noticeParent) {
			if (this._data && this._data.notice) {
				if (this._data.notice != data.notice) {
					NoticeMgr.Ins.removeNoticeListener(this._data.notice);
				}
				if (data.notice) {
					NoticeMgr.Ins.addNoticeListener(data.notice, this.noticeParent, data.noticeParams ? data.noticeParams : null);
				}
			} else if (data.notice) {
				NoticeMgr.Ins.addNoticeListener(data.notice, this.noticeParent, data.noticeParams ? data.noticeParams : null);
			}
		}
		this._data = data;
		this.updateWhenDataChanged();
	}
	set data(data: ITabBarItemData) {
		this.setData(data);
	}
	get data() {
		return this._data;
	}

	onClickCallbackFromTabBar: (index: number) => void;

	updateWhenDataChanged() {
		if (this._data) {
			if (this.iconSprite) {
				let path = this._data.icon || "";
				if (this._data.isSelected) {
					if (this.foregroundSprite) {
						if (this._data.iconSelect) {
							this.foregroundSprite.source = this._data.iconSelect;
						}else{
							if(this._data.needFlowEffect){
								this.foregroundSprite.source = ``;
							}else{
								this.foregroundSprite.source = `${path}1`;
							}
						}
					}
				}
				if (path != "") {
					this.iconSprite.source = path;
					this.iconSprite.enabled = true;
				} else {
					this.iconSprite.enabled = false;
				}
			}

			if (this.textColorSelected == "") {
				this.textColorSelected = "0x2A2A36";
			}
			if (this.textColorNormal == "") {
				this.textColorNormal = "0x707281";
			}

			if (this.textLabel) {
				if (this._data.text) {
					this.textLabel.enabled = true;
					this.textLabel.string = i18n(this._data.text);
					if (this._data.textSize) {
						this.textLabel.fontSize = this._data.textSize
					}
				} else {
					//this.textLabel.enabled = false;
				}
				if (this._data.fontFixedColor) {
					this.textLabel.node.color = (new cc.Color()).fromHEX(this._data.fontFixedColor)
				}
				else {
					if (this._data.isSelected) {
						this.textLabel.node.color = ColorUtils.hexToCCColor(parseInt(this.textColorSelected, 16));
					} else {
						this.textLabel.node.color = ColorUtils.hexToCCColor(parseInt(this.textColorNormal, 16));
					}
				}


				let outline = this.textLabel.getComponent(cc.LabelOutline);
				if (outline) {
					if (this._data.isSelected) {
						if (this.textOutlineColorSelected.length > 0) {
							outline.color = ColorUtils.hexToCCColor(parseInt(this.textOutlineColorSelected, 16));
						}
					} else {
						if (this.textOutlineColorNormal.length > 0) {
							outline.color = ColorUtils.hexToCCColor(parseInt(this.textOutlineColorNormal, 16));
						}
					}
				}
			}

			if (this.backgroundSprite) {
				if (this._data.isSelected) {
					if (this._data.backgroundSelected || this._data.background == "") {
						this.backgroundSprite.source = this._data.backgroundSelected;
						this.backgroundSprite.node.active = true;
					}
				} else {
					if (this._data.background || this._data.background == "") {
						this.backgroundSprite.source = this._data.background;
					}else {
						this.backgroundSprite.node.active = false;
					}
				}
			}

			if (this.foregroundSprite) {
				if (this._data.foreground) {
					this.foregroundSprite.source = this._data.foreground;
				}

				if (this._data.isSelected) {
					this.foregroundSprite.node.active = true;
					// this.iconSprite.node.active = false;
				} else {
					this.foregroundSprite.node.active = false;
					// this.iconSprite.node.active = true;
				}
			}

			if (this.spine) {
				if (this._data.isSelected && this._data.spineInfo) {
					let spineInfo = this._data.spineInfo
					this.spine.source = spineInfo.path
					this.spine.play(spineInfo.action, spineInfo?.isLoop)
					this.spine.node.active = true
				}
				else {
					this.spine.node.active = false
				}
			}

			if (this.allNode) {
				this.allNode.active = this._data.isAll;
			}

			if (this._data && this._data.needFlowEffect) {
				let isSelected = this._data.isSelected;
				if (!isSelected) {
					if (this.tween) {
						this.tween.stop();
						this.tween = undefined;
					}
					if (this.iconSprite) {
						this.iconSprite.node.y = this.originY;
					} else {
						this.iconSprite.node.y = 0;
					}
				} else {
					if (this.iconSprite) {
						if (!this.tween) {
							let time = 0.5;
							let offectY = 15;
							this.tween = cc
								.tween<cc.Node>(this.iconSprite.node)
								.to(time, { y: this.originY + offectY })
								.to(time, { y: this.originY })
								.union()
								.repeatForever();
							this.tween.start();
						}
					}
				}
			}
		}
	}

	private onItemClick() {
		if (this._data.notAllowTap) {
			if (this._data.notAllowTapTip) {
				PopMgr.Ins.show(this._data.notAllowTapTip);
			}
			return;
		}
		if (this.touchEnableWhenSelected || !this._data.isSelected) {
			if (this.onClickCallbackFromTabBar && this._data.index != undefined) {
				this.onClickCallbackFromTabBar(this._data.index);
			}
		}
	}

	protected onLoad(): void {
		if (this.iconSprite) {
			this.originY = this.iconSprite.node.y;
		} else {
			this.originY = 0;
		}

		this.btnComp = this.node.getComponent(GameButton) ?? this.node.addComponent(GameButton);
	}

	onEnable() {
		this.btnComp.addListener(BtnEventType.OnTouchTap, this.onItemClick, this);

		if (this.iconSprite) {
			this.originY = this.iconSprite.node.y;
		} else {
			this.originY = 0;
		}
	}

	onDisable() {
		this.btnComp.removeListener(BtnEventType.OnTouchTap, this.onItemClick, this);

		if (this._data && this._data.notice) {
			NoticeMgr.Ins.removeNoticeListener(this._data.notice);
		}
		if (this.tween) {
			this.tween.stop();
			this.tween = undefined;
			if (this.iconSprite) {
				this.iconSprite.node.y = this.originY;
			}
		}
		this.originY = undefined;
	}

	onDestroy(): void {
		this._data = undefined;
	}
}
