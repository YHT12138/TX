import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { PopMsgSubView } from "./PopMsgSubView";
import { PopViewEventType } from "./types/PopViewEventType";
import { BasePopView } from "../../core/popMessage/BasePopView";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { GameButton } from "../../extension/game/GameButton";
import { PopMgr } from "../../core/popMessage/PopMgr";

/**
 * @description:
 * @author: Zeros
 */

@RefClass
export class PopMsgView extends BasePopView {
	private m_SourceElm?: cc.Node;
	private m_content?: cc.Node;
	private m_Stack: List<string | IEntityDataLoader> = new List<string | IEntityDataLoader>();
	private m_ElmStore: List<PopMsgSubView> = new List<PopMsgSubView>();
	private _TouchEffectView: GameButton;
	private receiveEventPanel: cc.Node;

	private static readonly Distance: number = 30;

	private privateChatHead?: cc.Node;
	private privateChatHeadTimer: any;
	private privateChatHeadShowTime = 10 * 1000;
	private privateChatHeadPlayerId = 0;
	private headTween: cc.Tween;

	// 阻挡底下层级点击事件时，飘出的提示语
	private _tipMsgInBlock: string = "";

	public constructor() {
		super();
		this.skinName = "login/prefabs/view/popMsgView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.isBlockInputEvents = false;
		this.m_content = this.ResBase.getNode("root");
		this.m_SourceElm = this.ResBase.getNode("ScaleRoot");
		// this._TouchEffectView = this.ResBase.getComponent("TouchEffectView", GameButton);
		this.receiveEventPanel = this.ResBase.getNode("receiveEventPanel");
		this.receiveEventPanel.active = false;
	}

	public addEvents() {
		// this._TouchEffectView.addListener(BtnEventType.OnTouchTap, this.onTouch, this)
		CommonModule.Ins.addListener(CommonModuleEventType.BlockTouchEvent, this.switchTouchThough, this);
		this.receiveEventPanel.on(cc.Node.EventType.TOUCH_END, this._onClickPanelHandler, this);
	}

	public removeEvents() {
		CommonModule.Ins.removeListener(CommonModuleEventType.BlockTouchEvent, this.switchTouchThough, this);
		// this._TouchEffectView.removeListener(BtnEventType.OnTouchTap, this.onTouch, this)
		this.receiveEventPanel.off(cc.Node.EventType.TOUCH_END, this._onClickPanelHandler, this);
	}

	onTouch(source: any, args: any[]) {}

	private switchTouchThough(source: CommonModule, args: any[]) {
		let touchThough = !!args[0];
		// if ((<any>this.root)._touchListener)
		//     (<any>this.root)._touchListener.setSwallowTouches(touchThough);
		this.isBlockInputEvents = touchThough;
		if (touchThough && args[1]) {
			this._tipMsgInBlock = args[1];
			this.receiveEventPanel.active = true;
		} else {
			this._tipMsgInBlock = "";
			this.receiveEventPanel.active = false;
		}
	}

	private _onClickPanelHandler() {
		if (this._tipMsgInBlock) {
			PopMgr.Ins.show(this._tipMsgInBlock);
		}
	}

	public updateView(info: string | IEntityDataLoader) {
		if (info != null) {
			this.showPop(info);
		}
	}

	/**
	 * @description: 展示飘字动画
	 * @param info 文本信息
	 */
	public showPop(info: string | IEntityDataLoader) {
		if (this.root == null) {
			this.m_Stack.add(info);
			return;
		}

		this.playPop(info);
	}

	/**
	 * @description: 播放飘字动画
	 * @param info 文本信息
	 * @return:
	 */
	private playPop(info: string | IEntityDataLoader) {
		let elm = PoolMgr.Ins.impl(PopMsgSubView);
		if (!elm.isInit) {
			elm.init(cc.instantiate(this.m_SourceElm));
		}

		if (elm.root.parent == null) {
			this.m_content.addChild(elm.root);
		}

		elm.addListener(PopViewEventType.Complete, this.popCompleteHandler, this);
		elm.play(info, 0, 0);

		if (this.m_ElmStore.length > 0) {
			let offset = elm.height + PopMsgView.Distance;
			for (let i = this.m_ElmStore.length - 1; i >= 0; i--) {
				let other = this.m_ElmStore.get(i);
				other.moveOffset(offset);

				offset += other.height + PopMsgView.Distance;
			}
		}

		this.m_ElmStore.add(elm);
	}

	/**
	 * @description: 动画播放完毕
	 * @param target 对象
	 * @param args 参数
	 */
	private popCompleteHandler(target: PopMsgSubView, args: any[]) {
		this.m_ElmStore.remove(target);
		this.m_content.removeChild(target.root);
		PoolMgr.Ins.recover(target);
	}

	public clearAll() {
		this.m_Stack.clear();

		if (this.m_ElmStore.length > 0) {
			for (let i = 0; i < this.m_ElmStore.length; i++) {
				let other = this.m_ElmStore.get(i);
				PoolMgr.Ins.recover(other);
			}

			this.m_ElmStore.clear();
		}
	}

	public onClose() {
		this.receiveEventPanel.active = false;
		this._tipMsgInBlock = "";

		super.onClose();
	}
}
