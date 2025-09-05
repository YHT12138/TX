// FishingAttrPoolLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FishingAttrPoolLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _poolId:number;
	public get poolId():number {
		return this._poolId;
	}
	private _attrType:number;
	public get attrType():number {
		return this._attrType;
	}
	private _range:any;
	public get range():any {
		return this._range;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _attrMax:number;
	public get attrMax():number {
		return this._attrMax;
	}

	private static _store:Dictionary<number,FishingAttrPoolLO> = new Dictionary<number,FishingAttrPoolLO>();
	public static get store():Dictionary<number,FishingAttrPoolLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishingAttrPoolLO {
		let lo = new FishingAttrPoolLO();
		lo._id = buffer.readInt();
		lo._poolId = buffer.readInt();
		lo._attrType = buffer.readInt();
		lo._range = Json.parse(buffer.readString());
		lo._color = buffer.readInt();
		lo._attrMax = buffer.readInt();
		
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

	public static get(id:number):FishingAttrPoolLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

