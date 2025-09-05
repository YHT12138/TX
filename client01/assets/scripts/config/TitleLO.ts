// TitleLO.ts
// 此代码自动生成,不要手动修改.
// 来源：称号.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class TitleLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _expired:number;
	public get expired():number {
		return this._expired;
	}
	private _attrs:string;
	public get attrs():string {
		return this._attrs;
	}

	private static _store:Dictionary<number,TitleLO> = new Dictionary<number,TitleLO>();
	public static get store():Dictionary<number,TitleLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):TitleLO {
		let lo = new TitleLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._expired = buffer.readInt();
		lo._attrs = buffer.readString() || "";
		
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

	public static get(id:number):TitleLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

