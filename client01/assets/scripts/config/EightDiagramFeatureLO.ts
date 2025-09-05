// EightDiagramFeatureLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramFeatureLO {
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
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _buffDesc:string;
	public get buffDesc():string {
		return this._buffDesc;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _img:number;
	public get img():number {
		return this._img;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _effect:string;
	public get effect():string {
		return this._effect;
	}
	private _target:string;
	public get target():string {
		return this._target;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _canOverlay:number;
	public get canOverlay():number {
		return this._canOverlay;
	}
	private _totalTimes:number;
	public get totalTimes():number {
		return this._totalTimes;
	}
	private _times:number;
	public get times():number {
		return this._times;
	}
	private _countTiming:number;
	public get countTiming():number {
		return this._countTiming;
	}

	private static _store:Dictionary<number,EightDiagramFeatureLO> = new Dictionary<number,EightDiagramFeatureLO>();
	public static get store():Dictionary<number,EightDiagramFeatureLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramFeatureLO {
		let lo = new EightDiagramFeatureLO();
		lo._code = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._level = buffer.readInt();
		lo._desc = buffer.readString() || "";
		lo._buffDesc = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		lo._img = buffer.readInt();
		lo._type = buffer.readInt();
		lo._effect = buffer.readString() || "";
		lo._target = buffer.readString() || "";
		lo._condition = buffer.readString() || "";
		lo._canOverlay = buffer.readInt();
		lo._totalTimes = buffer.readInt();
		lo._times = buffer.readInt();
		lo._countTiming = buffer.readInt();
		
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

	public static get(id:number):EightDiagramFeatureLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

