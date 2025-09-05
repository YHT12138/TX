import { List } from "../../../../extension/basecore/List";
import { SoldierEntity } from "../base/SoldierEntity";
import { BaseGuildWarBattleEndExpress } from "./BaseGuildWarBattleEndExpress";

export class GuildWarBattleEndFlyAwayExpress extends BaseGuildWarBattleEndExpress {
	play(): void {
		if (!this._posList || !this._entity) {
			this.logWarning("未初始化退场表达式数据");
			return;
		}

		if (this._posList.length == 0) {
			this.logWarning("缺少位置数据");
			return;
		}

		let playComplete = this._playComplete;
		this._playComplete = null;
		this._entity.flyTo(this._posList.pop(), () => {
			playComplete && playComplete();
		});
	}
}
