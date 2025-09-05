// EquipUpsectionCostsLO.ts
// 此代码自动生成,不要手动修改.
// 来源：装备.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
export class EquipUpsectionCostsLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _equipLevel:number;
	public get equipLevel():number {
		return this._equipLevel;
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
	private _color:number;
	public get color():number {
		return this._color;
	}

	private static _store:List<EquipUpsectionCostsLO> = new List<EquipUpsectionCostsLO>();
	public static get store():List<EquipUpsectionCostsLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EquipUpsectionCostsLO {
		let lo = new EquipUpsectionCostsLO();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._equipLevel = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._desc = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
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

	public static get(index:number):EquipUpsectionCostsLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

