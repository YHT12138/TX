// EightDiagramCreepLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramCreepLO {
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
	private _isBoss:number;
	public get isBoss():number {
		return this._isBoss;
	}
	private _features:string;
	public get features():string {
		return this._features;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _desc:number;
	public get desc():number {
		return this._desc;
	}
	private _atk:number;
	public get atk():number {
		return this._atk;
	}
	private _life:number;
	public get life():number {
		return this._life;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _isFliped:number;
	public get isFliped():number {
		return this._isFliped;
	}
	private _isDark:number;
	public get isDark():number {
		return this._isDark;
	}
	private _model:string;
	public get model():string {
		return this._model;
	}

	private static _store:Dictionary<number,EightDiagramCreepLO> = new Dictionary<number,EightDiagramCreepLO>();
	public static get store():Dictionary<number,EightDiagramCreepLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramCreepLO {
		let lo = new EightDiagramCreepLO();
		lo._code = buffer.readInt();
		lo._pos = buffer.readString() || "";
		lo._isBoss = buffer.readInt();
		lo._features = buffer.readString() || "";
		lo._name = buffer.readString() || "";
		lo._desc = buffer.readInt();
		lo._atk = buffer.readInt();
		lo._life = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._isFliped = buffer.readInt();
		lo._isDark = buffer.readInt();
		lo._model = buffer.readString() || "";
		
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

	public static get(id:number):EightDiagramCreepLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

