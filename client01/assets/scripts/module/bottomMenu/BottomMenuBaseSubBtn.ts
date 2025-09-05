/**
 * @description:
 * @author: Zeros
 */

import { EventSubView } from "../../core/view/compoment/EventSubView";
import { List } from "../../extension/basecore/List";
import { GameSprite } from "../../extension/game/GameSprite";
import { EaseType } from "../../extension/view/types/EaseType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BottomMenuViewEventType } from "./types/BottomMenuViewEventType";


const fontConfig = {
	select: {
		color: new cc.Color().fromHEX("#707281"),
		//outlineColor: new cc.Color().fromHEX("#7A4738"),
	},
	normal: {
		color: new cc.Color().fromHEX("#707281"),
		//outlineColor: new cc.Color().fromHEX("#443B30"),
	}
}


export abstract class BottomMenuBaseSubBtn extends EventSubView<BottomMenuViewEventType, BottomMenuBaseSubBtn> {
	private _choose_bg: cc.Node;
	private _un_choose_bg: cc.Node;
	// private choose_icon: cc.Node;
	// private un_choose_icon: cc.Node;
	protected noticeSp: GameSprite;
	protected noticeLb: cc.Label;

	private _isValid: boolean = true;
	private _isSelect: boolean = false;

	// protected moduleMname: string = ""
	// protected posY: number = 0;

	private _btn: cc.Node;
	private _icon:GameSprite;
	private _labelNode:cc.Node;
	private _label:cc.Label;
	// private _btn: GameButton;
	// private _clickArea:cc.Node;
	// private _eventBlock:cc.BlockInputEvents;
	private _module: MODULE_Common_Enum;


	private _tweens:List<cc.Tween<cc.Node>> = new List<cc.Tween<cc.Node>>();

	private static readonly Duration:number = 0.3;
	private static readonly SelectBtnSize:cc.Vec2 = cc.v2(144, 90);
	private static readonly SelectLabelY:number = -15;
	
	private static readonly UnSelectBtnSize:cc.Vec2 = cc.v2(115, 70);
	private static readonly UnSelectLabelY:number = 15;
	

	public constructor(module: MODULE_Common_Enum) {
		super();
		this._module = module;
	}

	public get module(): MODULE_Common_Enum {
		return this._module;
	}
	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);

		// this._btn = this.ResBase.getComponent("area", GameButton);
		this._btn = this.root;
		this._icon = this.ResBase.getComponent("icon", GameSprite);
		this._labelNode = this.ResBase.getNode("name");
		this._choose_bg = this.ResBase.getNode("choose_bg");
		this._un_choose_bg = this.ResBase.getNode("un_choose_bg");
		
		this.noticeSp = this.ResBase.getComponent("red", GameSprite);

		this._choose_bg.active = false;
		// this.choose_icon.active = false;
		this.isSelect = false;
	}

	public setNameLabel(lb:cc.Label, red_lb:cc.Label) {
		this._label = lb;
		this.noticeLb = red_lb;
		this._label.node.active = false;
	}

	public open(isSelect: boolean) {
		this._isSelect = isSelect;
		this.updateSelectState();

		this.UpdateValidState();
		this.show();
	}

	/**
	 * @description: 是否有效
	 */
	public get IsValid(): boolean {
		return this._isValid;
	}

	public addEvents() {
		// this._btn.addListener(BtnEventType.OnTouchTap, this.onClickEventHandler, this);
		this._btn.on(cc.Node.EventType.TOUCH_END, this.onClickEventHandler, this);

		// if ((<any>this.root)._touchListener)
			// (<any>this.root)._touchListener.setSwallowTouches(false);

	}

	public removeEvents() {
		// this._btn.removeListener(BtnEventType.OnTouchTap, this.onClickEventHandler, this);
		this._btn.off(cc.Node.EventType.TOUCH_END, this.onClickEventHandler, this);
	}

	/**
	 * @description: 点击的事件响应
	 */
	protected onClickEventHandler() {
		if (!this.IsValid)
			return;

		if (this.isSelect)
			return;

		this.dispatchEvent(BottomMenuViewEventType.Click);

	}

	/**
	 * @description: 更新
	 * @param {type}
	 * @return:
	 */
	protected UpdateValidState(): void {
		this._isValid = this.getValidState();
	}


	/**
	 * @description: 按钮是否有效
	 */
	protected abstract getValidState(): boolean;

	public get isSelect(): boolean {
		return this._isSelect;
	}

	public set isSelect(value: boolean) {
		if (this._isSelect == value)
			return;
		
		this._isSelect = value;
		this.updateSelectState();
	}

	private replaceCommonToUnCommon(path: string): string {
		// 使用正则表达式匹配 common_ 开头的部分
		const pattern = /(common_)([^/]+)/;
		return path.replace(pattern, (match, p1, p2) => {
			return `un_${p1}${p2}`;
		});
	}
	private updateSelectState() {
		// console.log("BottomMenuBaseSubBtn updateSelectState", this._isSelect);
		this._choose_bg.active = this._isSelect;
		this._un_choose_bg.active = !this._isSelect;
		this._icon.node.active = true;
		// if (this._label != null) {
		// 	this._label.node.color = fontConfig.select.color;
		// 	this._label.node.active = !this._isSelect
		// 	//this._label.getComponent(cc.LabelOutline).color = this._isSelect ? fontConfig.select.outlineColor : fontConfig.normal.outlineColor;
		// }
		let str = this._icon.source;
		if (this._isSelect) {
			str = str.replace("un_", "");
		} else {
			str = str.replace("un_", "");
			str = this.replaceCommonToUnCommon(str);
		}
		this._icon.source = str;
		// let btnSize:cc.Vec2;
		let labelY:number;
		let iconScale:number;
		let btnScale:number;
		let iconEase:EaseType;
		if (this._isSelect) {
			// btnSize = BottomMenuBaseSubBtn.SelectBtnSize;
			labelY = BottomMenuBaseSubBtn.SelectLabelY;
			iconScale = 1;
			btnScale = 1;//1.2
			iconEase = EaseType.OutBack;
		} else {
			// btnSize = BottomMenuBaseSubBtn.UnSelectBtnSize;
			labelY = BottomMenuBaseSubBtn.UnSelectLabelY;
			iconScale = 1;//0
			btnScale = 1;
			iconEase = EaseType.OutCirc;
		}

		// this.stopTween();

		// let btnTween = cc.tween(this.root)
		// .to(BottomMenuBaseSubBtn.Duration, {scale:btnScale}, EaseUtils.GetEaseData(EaseType.OutCirc))
		// // .to(BottomMenuBaseSubBtn.Duration, {width:btnSize.x, height:btnSize.y}, EaseUtils.GetEaseData(EaseType.OutCirc))
		// .start();
		// this._tweens.add(btnTween);

		// let labelTween = cc.tween(this._labelNode)
		// .to(BottomMenuBaseSubBtn.Duration, {y:labelY}, EaseUtils.GetEaseData(EaseType.OutCirc))
		// .start();
		// this._tweens.add(labelTween);

		// let iconTween = cc.tween(this._icon.node)
		// .to(BottomMenuBaseSubBtn.Duration + 0.1, {scale:iconScale}, EaseUtils.GetEaseData(iconEase))
		// .call(this.stopTween.bind(this))
		// .start();

		// this._tweens.add(iconTween);
	}

	private stopTween() {
		if (this._tweens.length > 0) {
			let tween = this._tweens.removeAt(0);
			tween.stop();
		}
	}
}
