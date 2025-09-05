// MagicalReformStarLO.ts
// 此代码自动生成,不要手动修改.
// 来源：神器.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class MagicalReformStarLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _attr:number;
	public get attr():number {
		return this._attr;
	}
	private _section:number;
	public get section():number {
		return this._section;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}

	private static _store:List<MagicalReformStarLO> = new List<MagicalReformStarLO>();
	public static get store():List<MagicalReformStarLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MagicalReformStarLO {
		let lo = new MagicalReformStarLO();
		lo._id = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._attr = buffer.readInt();
		lo._section = buffer.readInt();
		lo._color = buffer.readInt();
		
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

	public static get(index:number):MagicalReformStarLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

