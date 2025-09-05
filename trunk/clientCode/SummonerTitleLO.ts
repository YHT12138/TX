// SummonerTitleLO.ts
// 此代码自动生成,不要手动修改.
// 来源：皮肤.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SummonerTitleLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _jumpModule:number;
	public get jumpModule():number {
		return this._jumpModule;
	}
	private _titleIcon:string;
	public get titleIcon():string {
		return this._titleIcon;
	}
	private _titleSpine:string;
	public get titleSpine():string {
		return this._titleSpine;
	}
	private _spienSource:string;
	public get spienSource():string {
		return this._spienSource;
	}

	private static _store:Dictionary<number,SummonerTitleLO> = new Dictionary<number,SummonerTitleLO>();
	public static get store():Dictionary<number,SummonerTitleLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SummonerTitleLO {
		let lo = new SummonerTitleLO();
		lo._code = buffer.readInt();
		lo._attr = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._color = buffer.readInt();
		lo._jumpModule = buffer.readInt();
		lo._titleIcon = buffer.readString() || "";
		lo._titleSpine = buffer.readString() || "";
		lo._spienSource = buffer.readString() || "";
		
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

	public static get(id:number):SummonerTitleLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

