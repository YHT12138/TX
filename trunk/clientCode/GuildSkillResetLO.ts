// GuildSkillResetLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { CostList } from "../module/common/entites/base/CostList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuildSkillResetLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _num:number;
	public get num():number {
		return this._num;
	}
	private _costs:CostList;
	public get costs():CostList {
		return this._costs;
	}

	private static _store:Dictionary<number,GuildSkillResetLO> = new Dictionary<number,GuildSkillResetLO>();
	public static get store():Dictionary<number,GuildSkillResetLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuildSkillResetLO {
		let lo = new GuildSkillResetLO();
		lo._num = buffer.readInt();
		lo._costs = CostList.parserData(buffer);
		
		return lo;
	}

	public static parse(buffer:BinaryReader, row:number, leftCount:number, out:ConfigParserOutVo) {
		let count = Math.min(Math.ceil(row / 29), leftCount);
		out.doRow = count * 29;
		out.doCount = count;
		this.parseGroup(buffer, count, leftCount);
	}

	private static parseGroup(buffer:BinaryReader, count:number, leftCount:number) {
		for (let i = 0; i < count; i++) {
			let lo = this.parseData(buffer);
			this._store.add(lo.num,  lo);
		}
		if (leftCount == count) {
			this._store.setReadonly(true);
		}
	}

	private static tryToInit() {
		if (this._buffer != null) {
			this.parseGroup(this._buffer, this._count, this._count);
			delete this._buffer;
			delete this._count;
		}
	}

	public static get(id:number):GuildSkillResetLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

