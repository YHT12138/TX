import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ChatModule } from "../ChatModule";
import { ChatModuleEventType } from "../types/ChatModuleEventType";
import { ChatEmojiItemVo } from "../vos/ChatEmojiItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class ChatEmojiItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	emoji_icon: GameSprite = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: ChatEmojiItemVo;
	public get data(): ChatEmojiItemVo {
		return this._data;
	}
	public set data(data: ChatEmojiItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() {}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this.emoji_icon.source = `chat/ui/emoji/bq_icon_expression${this._data.emojiNumber}`
		}
	}

	private _onTouchEndHandle() {
		ChatModule.Ins.dispatchEvent(ChatModuleEventType.SelectEmoji, this._data.emojiNumber);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
	}

	onDestroy() {}
}
