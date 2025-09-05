// FishEquipUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Json } from "../extension/basecore/Json";
import { List } from "../extension/basecore/List";
export class FishEquipUpgradeLO {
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
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _attr:any;
	public get attr():any {
		return this._attr;
	}
	private _unlockTask:number;
	public get unlockTask():number {
		return this._unlockTask;
	}
	private _costs:any;
	public get costs():any {
		return this._costs;
	}

	private static _store:List<FishEquipUpgradeLO> = new List<FishEquipUpgradeLO>();
	public static get store():List<FishEquipUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishEquipUpgradeLO {
		let lo = new FishEquipUpgradeLO();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._color = buffer.readInt();
		lo._attr = Json.parse(buffer.readString());
		lo._unlockTask = buffer.readInt();
		lo._costs = Json.parse(buffer.readString());
		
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

	public static get(index:number):FishEquipUpgradeLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

