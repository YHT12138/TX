// HaloLO.ts
// 此代码自动生成,不要手动修改.
// 来源：光环.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HaloLO {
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
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _blessingNumber:number;
	public get blessingNumber():number {
		return this._blessingNumber;
	}
	private _unlock:string;
	public get unlock():string {
		return this._unlock;
	}
	private _onlySkill:number;
	public get onlySkill():number {
		return this._onlySkill;
	}
	private _model:string;
	public get model():string {
		return this._model;
	}
	private _unlockNum:number;
	public get unlockNum():number {
		return this._unlockNum;
	}

	private static _store:Dictionary<number,HaloLO> = new Dictionary<number,HaloLO>();
	public static get store():Dictionary<number,HaloLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HaloLO {
		let lo = new HaloLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._color = buffer.readInt();
		lo._blessingNumber = buffer.readInt();
		lo._unlock = buffer.readString() || "";
		lo._onlySkill = buffer.readInt();
		lo._model = buffer.readString() || "";
		lo._unlockNum = buffer.readInt();
		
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

	public static get(id:number):HaloLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

