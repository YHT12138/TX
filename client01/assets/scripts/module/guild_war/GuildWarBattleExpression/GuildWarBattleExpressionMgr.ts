import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { GuildWarBattleStatus } from "../types/GuildWarType";
import { GuildWarBattleExpressionFightEnd } from "./GuildWarBattleExpressionFightEnd";
import { GuildWarBattleExpressionFighting } from "./GuildWarBattleExpressionFighting";
import { GuildWarBattleExpressionStart } from "./GuildWarBattleExpressionStart";
import { IGuildWarBattleExpression } from "./IGuildWarBattleExpression";

export class GuildWarBattleExpressionMgr {
	private static _ins: GuildWarBattleExpressionMgr;

	private dict: Dictionary<number, any>;

	/**
	 * static Instance:GuildWarBattleExpressionMgr
	 */
	public static get Ins(): GuildWarBattleExpressionMgr {
		if (this._ins == null) {
			this._ins = new GuildWarBattleExpressionMgr();
			this._ins.init();
		}
		return this._ins;
	}

	private init() {
		this.dict = new Dictionary<number, IGuildWarBattleExpression>();
		this.dict.setValue(GuildWarBattleStatus.Start, GuildWarBattleExpressionStart);
		this.dict.setValue(GuildWarBattleStatus.FightEnd, GuildWarBattleExpressionFightEnd);
		this.dict.setValue(GuildWarBattleStatus.Fighting, GuildWarBattleExpressionFighting);
	}

	getExpress(type: number): IGuildWarBattleExpression {
		let clr = this.dict.getValue(type);
		let ins = new clr();
		return ins;
	}
}
