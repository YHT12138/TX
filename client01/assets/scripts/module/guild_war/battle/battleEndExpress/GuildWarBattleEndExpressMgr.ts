import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { GuildWarEntityWithdrawType } from "../../types/GuildWarType";
import { GuildWarBattleEndAdvanceExpress } from "./GuildWarBattleEndAdvanceExpress";
import { GuildWarBattleEndFlyAwayExpress } from "./GuildWarBattleEndFlyAwayExpress";
import { IGuildWarBattleEndExpress } from "./IGuildWarBattleEndExpress";

export class GuildWarBattleEndExpressMgr {
	private static _ins: GuildWarBattleEndExpressMgr;

	private dict: Dictionary<number, any>;
	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): GuildWarBattleEndExpressMgr {
		if (this._ins == null) {
			this._ins = new GuildWarBattleEndExpressMgr();
			this._ins.init();
		}
		return this._ins;
	}

	private init() {
		this.dict = new Dictionary<number, IGuildWarBattleEndExpress>();
		this.dict.setValue(GuildWarEntityWithdrawType.Advance, GuildWarBattleEndAdvanceExpress);
		this.dict.setValue(GuildWarEntityWithdrawType.FlyAway, GuildWarBattleEndFlyAwayExpress);
	}

	getExpress(type: number): IGuildWarBattleEndExpress {
		let clr = this.dict.getValue(type);
		return new clr();
	}
}
