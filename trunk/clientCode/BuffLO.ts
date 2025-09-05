// BuffLO.ts
// 此代码自动生成,不要手动修改.
// 来源：技能.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class BuffLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _tiggerRate:number;
	public get tiggerRate():number {
		return this._tiggerRate;
	}
	private _effect:number;
	public get effect():number {
		return this._effect;
	}
	private _totalTimes:number;
	public get totalTimes():number {
		return this._totalTimes;
	}
	private _canDisperse:number;
	public get canDisperse():number {
		return this._canDisperse;
	}
	private _canOverlay:number;
	public get canOverlay():number {
		return this._canOverlay;
	}
	private _gainType:number;
	public get gainType():number {
		return this._gainType;
	}
	private _effectEx:any;
	public get effectEx():any {
		return this._effectEx;
	}

	private static _store:Dictionary<number,BuffLO> = new Dictionary<number,BuffLO>();
	public static get store():Dictionary<number,BuffLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):BuffLO {
		let lo = new BuffLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._tiggerRate = buffer.readInt();
		lo._effect = buffer.readInt();
		lo._totalTimes = buffer.readInt();
		lo._canDisperse = buffer.readInt();
		lo._canOverlay = buffer.readInt();
		lo._gainType = buffer.readInt();
		lo._effectEx = Json.parse(buffer.readString());
		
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
			this._store.add(lo.id,  lo);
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

	public static get(id:number):BuffLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

