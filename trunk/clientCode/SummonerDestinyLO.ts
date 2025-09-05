// SummonerDestinyLO.ts
// 此代码自动生成,不要手动修改.
// 来源：召唤师.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SummonerDestinyLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _baseAttr:string;
	public get baseAttr():string {
		return this._baseAttr;
	}
	private _desSkill:string;
	public get desSkill():string {
		return this._desSkill;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _hangUpBuff:string;
	public get hangUpBuff():string {
		return this._hangUpBuff;
	}
	private _rareAttr:number;
	public get rareAttr():number {
		return this._rareAttr;
	}

	private static _store:Dictionary<number,SummonerDestinyLO> = new Dictionary<number,SummonerDestinyLO>();
	public static get store():Dictionary<number,SummonerDestinyLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SummonerDestinyLO {
		let lo = new SummonerDestinyLO();
		lo._code = buffer.readInt();
		lo._icon = buffer.readString() || "";
		lo._baseAttr = buffer.readString() || "";
		lo._desSkill = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._hangUpBuff = buffer.readString() || "";
		lo._rareAttr = buffer.readInt();
		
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
			this._store.add(lo.code,  lo);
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

	public static get(id:number):SummonerDestinyLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

