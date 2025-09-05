// MagicalLO.ts
// 此代码自动生成,不要手动修改.
// 来源：神器.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class MagicalLO {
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
	private _name2:string;
	public get name2():string {
		return this._name2;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _icon2:string;
	public get icon2():string {
		return this._icon2;
	}
	private _icon3:string;
	public get icon3():string {
		return this._icon3;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _initEntryNum:string;
	public get initEntryNum():string {
		return this._initEntryNum;
	}
	private _decomposeExp:number;
	public get decomposeExp():number {
		return this._decomposeExp;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _starPoint:number;
	public get starPoint():number {
		return this._starPoint;
	}

	private static _store:Dictionary<number,MagicalLO> = new Dictionary<number,MagicalLO>();
	public static get store():Dictionary<number,MagicalLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MagicalLO {
		let lo = new MagicalLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._name2 = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._icon2 = buffer.readString() || "";
		lo._icon3 = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._color = buffer.readInt();
		lo._initEntryNum = buffer.readString() || "";
		lo._decomposeExp = buffer.readInt();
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

	public static get(id:number):MagicalLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

