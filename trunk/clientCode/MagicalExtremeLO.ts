// MagicalExtremeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：神器.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
export class MagicalExtremeLO {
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
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _icon2:string;
	public get icon2():string {
		return this._icon2;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _costs2:string;
	public get costs2():string {
		return this._costs2;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _exSkill:string;
	public get exSkill():string {
		return this._exSkill;
	}

	private static _store:List<MagicalExtremeLO> = new List<MagicalExtremeLO>();
	public static get store():List<MagicalExtremeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MagicalExtremeLO {
		let lo = new MagicalExtremeLO();
		lo._code = buffer.readInt();
		lo._id = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._icon2 = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._costs2 = buffer.readString() || "";
		lo._attr = buffer.readString() || "";
		lo._exSkill = buffer.readString() || "";
		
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

	public static get(index:number):MagicalExtremeLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

