// HeroFosterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class HeroFosterLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _fosterCosts:string;
	public get fosterCosts():string {
		return this._fosterCosts;
	}
	private _fosterAttr:string;
	public get fosterAttr():string {
		return this._fosterAttr;
	}
	private _attrRange:string;
	public get attrRange():string {
		return this._attrRange;
	}
	private _upgradeCosts:string;
	public get upgradeCosts():string {
		return this._upgradeCosts;
	}
	private _upgradeAttr:string;
	public get upgradeAttr():string {
		return this._upgradeAttr;
	}

	private static _store:List<HeroFosterLO> = new List<HeroFosterLO>();
	public static get store():List<HeroFosterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroFosterLO {
		let lo = new HeroFosterLO();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._fosterCosts = buffer.readString() || "";
		lo._fosterAttr = buffer.readString() || "";
		lo._attrRange = buffer.readString() || "";
		lo._upgradeCosts = buffer.readString() || "";
		lo._upgradeAttr = buffer.readString() || "";
		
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
			this._store.add(lo);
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

	public static get(index:number):HeroFosterLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

