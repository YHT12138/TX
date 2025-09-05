import { resource } from "../../extension/resources/ResourceManager";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { TimerComponent } from "../common/component/TimerComponent";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { BUTTON_TYPE, IMainBtnConfig, MainBtnConfig } from "./MainBtnConfig";

@RefClass
export class MainToolsButton {
	//根对象
	protected _root: cc.Node;
	private _node: cc.Node;
	private _path: string = "";
	private _data: IMainBtnConfig;
	private _loadId: number = 0;
	private _btn: CommonButtonComponent;

	private _prefab: cc.Prefab;
	public get prefab(): cc.Prefab {
		return this._prefab;
	}
	public set prefab(value: cc.Prefab) {
		if (this._prefab) resource.ResourceManager.sInstance.uncacheAsset(this._prefab);
		this._prefab = value;
		if (this._prefab) resource.ResourceManager.sInstance.cacheAsset(this._prefab);
	}

	constructor() {
		this._root = new cc.Node();
	}

	public rootHeight = 0
	public get data() {
		return this._data
	}
	public set data(data: IMainBtnConfig) {
		// if (this._data && this._data.noticeType) {
		// 	NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
		// }
		this._data = data;
		this._root.name = this._data.name;
		let path = MainBtnConfig.BTN_PREFAB_BY_TYPE[this._data.buttonType || BUTTON_TYPE.ICON];
		if (this._path != path) {
			this.reset();
			this._path = path;
			this._loadId = resource.ResourceManager.sInstance.load(this._path, cc.Prefab, (err, asset) => {
				if (!err && asset) {
					this.instanceBtn(asset);
					this.updateIcon();
				}
			});
			this._caculateHeight()
		} else {
			if (this._node) {
				this.updateIcon();
			} else {
				//资源加载中，回调会自动刷新
				this._caculateHeight()
			}
		}
		if (this._data.noticeType && this._node) {
			if (!NoticeMgr.Ins.hasNotice(this._data.noticeType, this._node)) {
				let img = this._node.getChildByName("notice_img_obj");
				if (img) {
					NoticeMgr.Ins.addNoticeListenerFromCustom(this._data.noticeType, img.getComponent(GameSprite));
				} else {
					NoticeMgr.Ins.addNoticeListener(this._data.noticeType, this._node, { x: 25, y: 30, scale: 0.8 });
				}
			}
		}

	}

	public get(): IMainBtnConfig {
		return this._data;
	}

	protected updateIcon() {
		// this._root.x = 0;
		// this._root.y = 0;

		if (this._btn) {
			this._btn.setData({
				icon: `${this._data.iconFunc ? this._data.iconFunc() : this._data.icon}`,
				label: `${this._data.labelFunc ? this._data.labelFunc() : i18n(this._data.label)}`,
				effect: this._data.effect,
				effectOffset: this._data.effectOffset,
				clickFunc: this._data.clickFunc,
			});
			if (this._data.label) {
				this._btn.label.node.parent.active = true
			} else {
				this._btn.label.node.parent.active = false
			}
			if (this._node.getChildByName("bg")) {
				if (this._data.isNotBg) {
					this._node.getChildByName("bg").active = false
				} else {
					this._node.getChildByName("bg").active = true
				}
			}
		}
		if (this._data.timerFunc) {
			let leftTime = this._data.timerFunc();
			let timeComponent = this._node.getComponent(TimerComponent);
			if (timeComponent) {
				if (leftTime > 0) {
					timeComponent.showNode();
					timeComponent.setLeftTime(leftTime, this.onTimerEnd, this, 2);
				} else {
					timeComponent.hideNode();
				}
			}
			if (leftTime > 0) {
				this._root.height = 130
			} else {
				this._root.height = 100
			}
		} else {
			let timeComponent = this._node.getComponent(TimerComponent);
			if (timeComponent) {
				timeComponent.hideNode();
			}
			this._root.height = 100
		}
		this.rootHeight = this._root.height
	}

	private _caculateHeight() {
		if (this._data.timerFunc) {
			let leftTime = this._data.timerFunc();
			if (leftTime > 0) {
				this.rootHeight = 130
			} else {
				this.rootHeight = 100
			}
		} else {
			this.rootHeight = 100
		}
	}


	private onTimerEnd() {
		if (this._data?.buttonType) {
			if (this._data.buttonType == BUTTON_TYPE.ICON_WITH_TIME) {
				HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
			}
			else {
				HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns);
			}
		}
		else {
			HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns);
			HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
		}
	}


	private clickHandler(target: CommonButtonComponent, args: any[]) {
		if (this._data.clickFunc) {
			this._data.clickFunc();
		}
	}

	public get root(): cc.Node {
		return this._root;
	}

	private instanceBtn(asset: cc.Asset) {
		this.prefab = asset as cc.Prefab;
		this._node = cc.instantiate(this.prefab);
		if (this._data.noticeType) {
			if (!NoticeMgr.Ins.hasNotice(this._data.noticeType, this._node)) {
				let img = this._node.getChildByName("notice_img_obj");
				if (img) {
					NoticeMgr.Ins.addNoticeListenerFromCustom(this._data.noticeType, img.getComponent(GameSprite));
				} else {
					NoticeMgr.Ins.addNoticeListener(this._data.noticeType, this._node, { x: 25, y: 30, scale: 0.8 });
				}
			}
		}

		this._btn = this._node.getComponent(CommonButtonComponent);
		if (this._btn != null) {
			this._btn.addListener(BtnEventType.OnTouchTap, this.clickHandler, this);
		}

		if (this._root) {
			this._root.addChild(this._node, 1);
		}
		this._root.setContentSize(this._node.getContentSize());

		if (this.root.parent)
			this.root.parent.emit(cc.Node.EventType.CHILD_ADDED, this.root)
		// 背景
		// this._node.getChildByName("bg").active = this._data.buttonType == BUTTON_TYPE.ICON;
	}

	/**
	 * @description: 清空加载器
	 */
	protected clearLoader() {
		if (this._loadId > 0) {
			resource.ResourceManager.sInstance.stopLoad(this._loadId);
			this._loadId = 0;
		}
	}

	private reset() {
		if (this._btn != null) {
			this._btn.removeListener(BtnEventType.OnTouchTap, this.clickHandler, this);
			this._btn = null;
		}
		if (this._data && this._data.noticeType) {
			NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
		}

		if (this._node != null) {
			if (this._node.parent != null) {
				this._node.removeFromParent();
				this._node.destroy();
			}
			this._node = null;
		}

		if (this._root) {
			this._root.x = 0;
			this._root.y = 0;
		}
	}

	public destroy() {
		this.clearLoader();
		this.reset();

		if (this._root && this._root.parent) {
			this._root.removeFromParent();
			this._root.destroy();
		}
		this._path = "";
		if (this._data && this._data.noticeType) {
			NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
		}
		this._data = undefined;
		this._root = undefined;
		this.prefab = undefined;
	}

	// public impl() {
	// }

	// public recover() {
	// }

	//主城那边的使用顺序会导致红点出问题
	// public removeNoticeListener() {
	// 	if (this._data && this._data.noticeType) {
	// 		NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
	// 	}
	// }
}
