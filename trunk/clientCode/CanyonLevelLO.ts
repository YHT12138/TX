// CanyonLevelLO.ts
// 此代码自动生成,不要手动修改.
// 来源：峡谷守卫战.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class CanyonLevelLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _skill:number;
	public get skill():number {
		return this._skill;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}

	private static _store:List<CanyonLevelLO> = new List<CanyonLevelLO>();
	public static get store():List<CanyonLevelLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):CanyonLevelLO {
		let lo = new CanyonLevelLO();
		lo._subType = buffer.readInt();
		lo._level = buffer.readInt();
		lo._skill = buffer.readInt();
		lo._weight = buffer.readInt();
		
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

	public static get(index:number):CanyonLevelLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

