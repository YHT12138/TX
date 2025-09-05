// FishLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FishLO {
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
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _typeName:string;
	public get typeName():string {
		return this._typeName;
	}
	private _model:string;
	public get model():string {
		return this._model;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _sizeRage:any;
	public get sizeRage():any {
		return this._sizeRage;
	}
	private _basePrice:any;
	public get basePrice():any {
		return this._basePrice;
	}
	private _fishExp:any;
	public get fishExp():any {
		return this._fishExp;
	}
	private _attrRage:string;
	public get attrRage():string {
		return this._attrRage;
	}
	private _lockLevel:number;
	public get lockLevel():number {
		return this._lockLevel;
	}
	private _desc1:string;
	public get desc1():string {
		return this._desc1;
	}
	private _desc2:string;
	public get desc2():string {
		return this._desc2;
	}
	private _xoffset:number;
	public get xoffset():number {
		return this._xoffset;
	}

	private static _store:Dictionary<number,FishLO> = new Dictionary<number,FishLO>();
	public static get store():Dictionary<number,FishLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishLO {
		let lo = new FishLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._type = buffer.readInt();
		lo._typeName = LangParser.getConfig(buffer.readString() || "");
		lo._model = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		lo._color = buffer.readInt();
		lo._sizeRage = Json.parse(buffer.readString());
		lo._basePrice = Json.parse(buffer.readString());
		lo._fishExp = Json.parse(buffer.readString());
		lo._attrRage = buffer.readString() || "";
		lo._lockLevel = buffer.readInt();
		lo._desc1 = LangParser.getConfig(buffer.readString() || "");
		lo._desc2 = LangParser.getConfig(buffer.readString() || "");
		lo._xoffset = buffer.readInt();
		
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

	public static get(id:number):FishLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

