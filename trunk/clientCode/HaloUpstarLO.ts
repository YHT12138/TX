// HaloUpstarLO.ts
// 此代码自动生成,不要手动修改.
// 来源：光环.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class HaloUpstarLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _id:number;
	public get id():number {
		return this._id;
	}
	private _costHalo:string;
	public get costHalo():string {
		return this._costHalo;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _exSkill:number;
	public get exSkill():number {
		return this._exSkill;
	}
	private _extUnlock:number;
	public get extUnlock():number {
		return this._extUnlock;
	}

	private static _store:List<HaloUpstarLO> = new List<HaloUpstarLO>();
	public static get store():List<HaloUpstarLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HaloUpstarLO {
		let lo = new HaloUpstarLO();
		lo._code = buffer.readInt();
		lo._id = buffer.readInt();
		lo._costHalo = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._attr = buffer.readString() || "";
		lo._exSkill = buffer.readInt();
		lo._extUnlock = buffer.readInt();
		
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

	public static get(index:number):HaloUpstarLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

