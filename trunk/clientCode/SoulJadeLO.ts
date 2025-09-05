// SoulJadeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：魂玉.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SoulJadeLO {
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
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _cartoon:string;
	public get cartoon():string {
		return this._cartoon;
	}
	private _special:number;
	public get special():number {
		return this._special;
	}
	private _kind:number;
	public get kind():number {
		return this._kind;
	}

	private static _store:Dictionary<number,SoulJadeLO> = new Dictionary<number,SoulJadeLO>();
	public static get store():Dictionary<number,SoulJadeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SoulJadeLO {
		let lo = new SoulJadeLO();
		lo._code = buffer.readInt();
		lo._icon = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._color = buffer.readInt();
		lo._cartoon = buffer.readString() || "";
		lo._special = buffer.readInt();
		lo._kind = buffer.readInt();
		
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

	public static get(id:number):SoulJadeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

