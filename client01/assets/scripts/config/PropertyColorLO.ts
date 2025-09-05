// PropertyColorLO.ts
// 此代码自动生成,不要手动修改.
// 来源：货币表.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
export class PropertyColorLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _type:number;
	public get type():number {
		return this._type;
	}
	private _code:number;
	public get code():number {
		return this._code;
	}
	private _num:number;
	public get num():number {
		return this._num;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _shortDesc:string;
	public get shortDesc():string {
		return this._shortDesc;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _modules:string;
	public get modules():string {
		return this._modules;
	}
	private _showType:string;
	public get showType():string {
		return this._showType;
	}
	private _activityCode:number;
	public get activityCode():number {
		return this._activityCode;
	}

	private static _store:List<PropertyColorLO> = new List<PropertyColorLO>();
	public static get store():List<PropertyColorLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):PropertyColorLO {
		let lo = new PropertyColorLO();
		lo._type = buffer.readInt();
		lo._code = buffer.readInt();
		lo._num = buffer.readInt();
		lo._color = buffer.readInt();
		lo._icon = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._shortDesc = LangParser.getConfig(buffer.readString() || "");
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._modules = buffer.readString() || "";
		lo._showType = buffer.readString() || "";
		lo._activityCode = buffer.readInt();
		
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

	public static get(index:number):PropertyColorLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

