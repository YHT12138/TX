// HeroUpstarCostsLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroUpstarCostsLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _nextCode:number;
	public get nextCode():number {
		return this._nextCode;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _upAttr:string;
	public get upAttr():string {
		return this._upAttr;
	}

	private static _store:Dictionary<number,HeroUpstarCostsLO> = new Dictionary<number,HeroUpstarCostsLO>();
	public static get store():Dictionary<number,HeroUpstarCostsLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroUpstarCostsLO {
		let lo = new HeroUpstarCostsLO();
		lo._code = buffer.readInt();
		lo._nextCode = buffer.readInt();
		lo._level = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._upAttr = buffer.readString() || "";
		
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

	public static get(id:number):HeroUpstarCostsLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

