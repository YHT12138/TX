// HeroTransformLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class HeroTransformLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _transformLevel:number;
	public get transformLevel():number {
		return this._transformLevel;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _progress:number;
	public get progress():number {
		return this._progress;
	}
	private _task:string;
	public get task():string {
		return this._task;
	}
	private _talent:string;
	public get talent():string {
		return this._talent;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _starPoint:number;
	public get starPoint():number {
		return this._starPoint;
	}

	private static _store:List<HeroTransformLO> = new List<HeroTransformLO>();
	public static get store():List<HeroTransformLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroTransformLO {
		let lo = new HeroTransformLO();
		lo._code = buffer.readInt();
		lo._transformLevel = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._progress = buffer.readInt();
		lo._task = buffer.readString() || "";
		lo._talent = buffer.readString() || "";
		lo._attr = buffer.readString() || "";
		lo._color = buffer.readInt();
		lo._type = buffer.readInt();
		lo._starPoint = buffer.readInt();
		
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

	public static get(index:number):HeroTransformLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

