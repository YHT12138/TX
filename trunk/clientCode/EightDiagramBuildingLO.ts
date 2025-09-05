// EightDiagramBuildingLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramBuildingLO {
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
	private _features:string;
	public get features():string {
		return this._features;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _isFliped:number;
	public get isFliped():number {
		return this._isFliped;
	}
	private _isDark:number;
	public get isDark():number {
		return this._isDark;
	}
	private _times:number;
	public get times():number {
		return this._times;
	}
	private _img:string;
	public get img():string {
		return this._img;
	}
	private _model:number;
	public get model():number {
		return this._model;
	}
	private _used:number;
	public get used():number {
		return this._used;
	}
	private _bullet:number;
	public get bullet():number {
		return this._bullet;
	}

	private static _store:Dictionary<number,EightDiagramBuildingLO> = new Dictionary<number,EightDiagramBuildingLO>();
	public static get store():Dictionary<number,EightDiagramBuildingLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramBuildingLO {
		let lo = new EightDiagramBuildingLO();
		lo._code = buffer.readInt();
		lo._pos = buffer.readString() || "";
		lo._features = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._desc = buffer.readString() || "";
		lo._isFliped = buffer.readInt();
		lo._isDark = buffer.readInt();
		lo._times = buffer.readInt();
		lo._img = buffer.readString() || "";
		lo._model = buffer.readInt();
		lo._used = buffer.readInt();
		lo._bullet = buffer.readInt();
		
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

	public static get(id:number):EightDiagramBuildingLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

