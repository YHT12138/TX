import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameRichText } from "../../../extension/game/GameRichText";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildChatItemCompVo } from "../vos/GuildChatItemCompVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildMiniChatItemComp extends BaseComponent implements IListItem {
	index: number;
	renderOrders?: string[];
	isSelect?: boolean;

	@property(GameRichText)
	content_lb: GameRichText = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildChatItemCompVo;
	public get data(): GuildChatItemCompVo {
		return this._data;
	}
	public set data(data: GuildChatItemCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private _updateHeightTimer: number = 0;

	onLoad() {}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let playerBaseInfo = this._data.chatData.info.fromPlayer;
			let msg = this._data.chatData.textFlow.replace("color=2a2a36","color=a4a4a4");
			this.content_lb.string = `<color=#218D8E>${playerBaseInfo.name}：</color> ${msg}`

			this._clearTimer();
			this._updateHeightTimer = TimeMgr.Ins.callLater(0.1, () => {
				if (this.content_lb.node.height > 32) {
					this.node.height = this.content_lb.node.height;
				} else {
					this.node.height = 32;
				}

				this.content_lb.node.getComponent(cc.Widget).updateAlignment();
				this._updateHeightTimer = 0;
			});
		}
	}

	private _clearTimer() {
		if (this._updateHeightTimer > 0) {
			TimeMgr.Ins.remove(this._updateHeightTimer);
			this._updateHeightTimer = 0;
		}
	}

	onDisable() {
		this._clearTimer();
	}

	onDestroy() {}
}
