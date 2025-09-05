import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { BasePopView } from "../../core/popMessage/BasePopView";
import { UIMgr } from "../../core/manager/UIMgr";
import { ChatBroadcastMsgSubView } from "./ChatBroadcastMsgSubView";
import { ChatBroadcastPopInfoVo } from "./vos/ChatBroadcastPopInfoVo";
import { ChatModule } from "./ChatModule";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { SubView } from "../../core/view/compoment/SubView";

@RefClass
export class ChatBroadcastMsgView extends BasePopView {
	private static readonly ScaleTime: number = 0.3;

	private m_SourceElm?: cc.Node;
	private m_ElmStore: List<ChatBroadcastMsgSubView> = new List<ChatBroadcastMsgSubView>();
	private bg: cc.Node;
	private _scaleTween: cc.Tween<cc.Node>;

	public constructor() {
		super();
		this.skinName = "chat/prefabs/view/chat_broadcast_msg_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.isBlockInputEvents = false;

		this.bg = this.ResBase.getNode("bg");
		this.m_SourceElm = this.ResBase.getNode("broadcast_msg");
		this.m_SourceElm.active = false;
		this.bg.scaleX = 0;
	}

	/**
	 * @description: 缩放动画完成
	 */
	private scaleDoneHandler() {
		this._clearTw();
		this.showPop();
	}

	public addEvents() {}

	public removeEvents() {}

	public updateView() {
		if (this.m_ElmStore.length > 0) {
			return;
		}

		this._clearTw();
		this._scaleTween = cc.tween(this.bg).to(ChatBroadcastMsgView.ScaleTime, { scaleX: 1 }).call(this.scaleDoneHandler.bind(this)).start();
	}

	public showPop() {
		let info: ChatBroadcastPopInfoVo = ChatModule.Ins.broadcastPopInfoQueue.shift();
		if (info == null || this.root == null) {
			TimeMgr.Ins.callLater(1, () => {
				UIMgr.Ins.close(ChatBroadcastMsgView);
				// this.hide();
			});
			return;
		}

		let elm = PoolMgr.Ins.impl(ChatBroadcastMsgSubView);
		if (!elm.isInit) {
			elm.init(cc.instantiate(this.m_SourceElm));
		}

		if (elm.root.parent == null) {
			this.root.addChild(elm.root);
		}

		elm.root.active = true;
		elm.addListener(ChatModuleEventType.BroadcastPopComplete, this.popCompleteHandler, this);
		elm.play(info);

		this.m_ElmStore.add(elm);
	}

	/**
	 * @description: 动画播放完毕
	 * @param target 对象
	 * @param args 参数
	 */
	private popCompleteHandler(target: ChatBroadcastMsgSubView, args: any[]) {
		this.m_ElmStore.remove(target);
		target.root.removeFromParent();
		PoolMgr.Ins.recover(target);

		let info: List<ChatBroadcastPopInfoVo> = ChatModule.Ins.broadcastPopInfoQueue;
		if (info?.length == 0 || this.root == null) {
			this._clearTw();
			this._scaleTween = cc
				.tween(this.bg)
				.to(ChatBroadcastMsgView.ScaleTime, { scaleX: 0 })
				.call(() => {
					UIMgr.Ins.close(ChatBroadcastMsgView);
					// this.hide();
				})
				.start();
		} else {
			this.updateView();
		}
	}

	public clearAll() {}

	private _clearTw() {
		if (this._scaleTween) {
			this._scaleTween.stop();
			this._scaleTween = null;
		}
	}

	public hide() {
		super.hide();

		if (this.isInit) {
			this._clearTw();
			this.bg.scaleX = 0;
		}

		while (this.m_ElmStore.length > 0) {
			let target = this.m_ElmStore.pop();
			target.root.removeFromParent();
			PoolMgr.Ins.recover(target);
		}
	}

	// onClose() {
	// 	super.onClose();
	// 	this._clearTw();
	// 	this.bg.scaleX = 0;
	// }
}
