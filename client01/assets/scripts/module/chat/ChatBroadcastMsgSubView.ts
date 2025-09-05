import { EventSubView } from "../../core/view/compoment/EventSubView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ILateUpdate } from "../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { ChatBroadcastPopInfoVo } from "./vos/ChatBroadcastPopInfoVo";

@RefClass
export class ChatBroadcastMsgSubView extends EventSubView<ChatModuleEventType, ChatBroadcastMsgSubView> implements IPoolInstance, ILateUpdate {
	private rich_txt: cc.RichText;
	private _info: ChatBroadcastPopInfoVo;

	public init(root: cc.Node) {
		super.init(root);

		this.rich_txt = this.ResBase.getComponent("rich_txt", cc.RichText);
	}

	/**
	 * @description: 开始飘字动画
	 * @param info 文本信息
	 * @param x 初始位置x
	 * @param y 初始位置y
	 */
	public play(info: ChatBroadcastPopInfoVo) {
		this._info = info;
		this._root.active = true;
		this.rich_txt.string = this._info.info.textFlow;
		this.rich_txt.node.x = this.root.width / 2;

		TimeMgr.Ins.callFew(() => {
			this.rich_txt.node.x = this.root.width / 2;
			this._targetX = -(this.rich_txt.node.width + this.root.width / 2);
			UpdateMgr.Ins.addLateUpdateHandler(this);
		});
	}

	private _targetX: number;
	private _moveSpeed: number = 175;

	onLateUpdate(deltaTime: number): void {
		this.rich_txt.node.x -= deltaTime * this._moveSpeed;
		if (this.rich_txt.node.x < this._targetX) {
			UpdateMgr.Ins.removeLateUpdateHandler(this);
			this.moveDoneHandler();
		}
	}

	/**
	 * @description: 动画完成
	 */
	private moveDoneHandler() {
		this.dispatchEvent(ChatModuleEventType.BroadcastPopComplete);
	}

	public impl() {}

	public recover() {
		this.clearListeners();
		UpdateMgr.Ins.removeLateUpdateHandler(this);
		this._info = null;
		this._root.active = false;
		this.rich_txt.string = "";
	}
}
