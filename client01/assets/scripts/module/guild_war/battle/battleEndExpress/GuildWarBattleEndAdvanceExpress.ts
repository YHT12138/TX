import { BaseGuildWarBattleEndExpress } from "./BaseGuildWarBattleEndExpress";

export class GuildWarBattleEndAdvanceExpress extends BaseGuildWarBattleEndExpress {
	play(): void {
		if (!this._posList || !this._entity) {
			this.logWarning("未初始化退场表达式数据");
			return;
		}

		let playComplete = this._playComplete;
		this._playComplete = null;
		this._entity.moveTo(this._posList, () => {
			playComplete && playComplete();
		});
	}
}
