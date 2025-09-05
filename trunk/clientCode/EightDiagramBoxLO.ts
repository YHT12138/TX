// EightDiagramBoxLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramBoxLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _pos:string;
	public get pos():string {
		return this._pos;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _items:string;
	public get items():string {
		return this._items;
	}
	private _isFliped:number;
	public get isFliped():number {
		return this._isFliped;
	}
	private _isDark:number;
	public get isDark():number {
		return this._isDark;
	}
	private _islock:number;
	public get islock():number {
		return this._islock;
	}
	private _img:string;
	public get img():string {
		return this._img;
	}

	private static _store:Dictionary<number,EightDiagramBoxLO> = new Dictionary<number,EightDiagramBoxLO>();
	public static get store():Dictionary<number,EightDiagramBoxLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramBoxLO {
		let lo = new EightDiagramBoxLO();
		lo._code = buffer.readInt();
		lo._pos = buffer.readString() || "";
		lo._name = buffer.readString() || "";
		lo._rewards = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._items = buffer.readString() || "";
		lo._isFliped = buffer.readInt();
		lo._isDark = buffer.readInt();
		lo._islock = buffer.readInt();
		lo._img = buffer.readString() || "";
		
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

	public static get(id:number):EightDiagramBoxLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

